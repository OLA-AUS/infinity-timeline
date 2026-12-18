/**
 * River chat and private messages for shared personal rivers (spec: docs/specs/river-chat.md).
 *
 * A shared river (a family tree, a club, friends) gets one "river chat" that every member is in,
 * and members can start private conversations with one or more other members of the same river.
 * Everything is end-to-end encrypted: each conversation has its own key, shared only with the
 * devices of the people in it, so the server (and anyone else in the river) sees only ciphertext.
 *
 * This file is pure logic: the message model, who may be in a conversation, ordering, edits and
 * unsends, and the encryption itself (WebCrypto: X25519 key agreement, Ed25519 signatures,
 * AES-256-GCM). There is no network code. Sending and receiving wait for the backend
 * (docs/ROADMAP.md, Phase 1), which will only ever relay and store the sealed envelopes.
 */

// ---------------------------------------------------------------------------------------------
// The model
// ---------------------------------------------------------------------------------------------

/** The roles of a shared river (docs/PERSONAL_SPACES.md, "Invite links and roles"). */
export type ChatRole = 'owner' | 'editor' | 'contributor' | 'viewer';

/** A device's public keys, as other members see them. */
export interface DevicePublic {
  id: string;
  /** X25519 public key: conversation keys are encrypted to it. */
  agreeKey: JsonWebKey;
  /** Ed25519 public key: checks that messages really came from this device. */
  signKey: JsonWebKey;
}

/** A device's own key pairs. The private halves are created non-extractable and never leave it. */
export interface DeviceKeys {
  id: string;
  agree: CryptoKeyPair;
  sign: CryptoKeyPair;
}

/** Someone in a shared river, as the chat needs to know them. */
export interface ChatMember {
  id: string;
  name: string;
  role: ChatRole;
  /** Under 18. Their private conversations must include one of their guardians. */
  minor?: boolean;
  /** For a minor: the members who are their parents or guardians. */
  guardianIds?: string[];
  devices: DevicePublic[];
}

/** 'river' = everyone in the river; 'private' = the members chosen when it was started. */
export type ThreadKind = 'river' | 'private';

export interface ChatThread {
  id: string;
  spaceId: string;
  kind: ThreadKind;
  memberIds: string[];
  /** Optional name for a private group ("Cousins"). The river chat uses the river's name. */
  title?: string;
  createdBy: string;
  createdAt: string;
  /** Goes up by one each time the conversation key is replaced (someone left or was removed). */
  keyVersion: number;
}

/** A message as its readers see it, after it has been opened. */
export interface ChatMessage {
  id: string;
  threadId: string;
  authorId: string;
  deviceId: string;
  /** When the author's device says it was written (ISO). Shown, but not trusted for order. */
  at: string;
  /** Lamport clock: one more than the highest the author's device had seen. Orders the chat. */
  lamport: number;
  text: string;
  /** The message this one answers. */
  replyTo?: string;
  /** A point in the river this message is about, so the river can show it there. */
  about?: { kind: 'event' | 'person'; id: string };
  /** This message replaces the text of an earlier message by the same author. */
  edits?: string;
  /** This message takes back an earlier message by the same author. */
  unsend?: string;
}

/** A message ready to show: edits applied, unsent ones marked, with their earlier versions. */
export interface ShownMessage extends ChatMessage {
  edited: boolean;
  unsent: boolean;
  /** Earlier texts of an edited message, oldest first. Empty once a message is unsent. */
  history: string[];
}

/** The river chat's id is fixed, so every member's device finds the same conversation. */
export function riverThreadId(spaceId: string): string {
  return `chat:river:${spaceId}`;
}

/** The river chat: everyone in the river. */
export function riverThread(spaceId: string, members: ChatMember[], createdBy: string, createdAt: string): ChatThread {
  return {
    id: riverThreadId(spaceId),
    spaceId,
    kind: 'river',
    memberIds: members.map((m) => m.id),
    createdBy,
    createdAt,
    keyVersion: 1,
  };
}

/**
 * Problems with a proposed conversation, in plain words (empty = fine). The safety rules:
 * - only people already in this river can be in it: there's no way to message strangers;
 * - a private conversation with someone under 18 must include one of their guardians.
 */
export function checkThread(kind: ThreadKind, memberIds: string[], river: ChatMember[]): string[] {
  const byId = new Map(river.map((m) => [m.id, m]));
  const ids = [...new Set(memberIds)];
  const problems: string[] = [];
  for (const id of ids) if (!byId.has(id)) problems.push(`${id} isn't a member of this river.`);
  if (kind === 'private' && ids.length < 2) problems.push('A private conversation needs at least two people.');
  if (kind === 'private') {
    for (const id of ids) {
      const m = byId.get(id);
      if (!m?.minor) continue;
      const guardians = m.guardianIds ?? [];
      if (guardians.length === 0) problems.push(`${m.name} is under 18 and has no guardian set in this river, so they can only use the river chat.`);
      else if (!guardians.some((g) => ids.includes(g))) problems.push(`${m.name} is under 18: a private conversation with them must include a parent or guardian.`);
    }
  }
  return problems;
}

/** Start a private conversation, or explain why it can't be started. */
export function privateThread(
  spaceId: string,
  id: string,
  memberIds: string[],
  river: ChatMember[],
  createdBy: string,
  createdAt: string,
  title?: string,
): { thread?: ChatThread; problems: string[] } {
  const ids = [...new Set([createdBy, ...memberIds])];
  const problems = checkThread('private', ids, river);
  if (problems.length) return { problems };
  return { thread: { id, spaceId, kind: 'private', memberIds: ids, title, createdBy, createdAt, keyVersion: 1 }, problems };
}

/** The conversations this member can see. */
export function threadsFor(memberId: string, threads: ChatThread[]): ChatThread[] {
  return threads.filter((t) => t.memberIds.includes(memberId));
}

/** The next Lamport clock value for a device that has seen these messages. */
export function nextLamport(seen: { lamport: number }[]): number {
  let max = 0;
  for (const m of seen) if (m.lamport > max) max = m.lamport;
  return max + 1;
}

/** Chat order: Lamport clock, then device, then id, so every device shows the same order. */
export function orderMessages<T extends ChatMessage>(messages: T[]): T[] {
  return [...messages].sort(
    (a, b) => a.lamport - b.lamport || a.deviceId.localeCompare(b.deviceId) || a.id.localeCompare(b.id),
  );
}

/**
 * What to show: edits replace the text of the message they edit, and an unsend blanks it, but
 * only when they come from the message's own author. The edit and unsend messages themselves
 * aren't shown as rows. Earlier texts of an edited message are kept in `history`; an unsent
 * message keeps none (the relay also drops its sealed copy; see the spec).
 */
export function shownMessages(messages: ChatMessage[]): ShownMessage[] {
  const ordered = orderMessages(messages);
  const rows = new Map<string, ShownMessage>();
  for (const m of ordered) {
    if (!m.edits && !m.unsend) rows.set(m.id, { ...m, edited: false, unsent: false, history: [] });
  }
  for (const m of ordered) {
    const target = rows.get(m.edits ?? m.unsend ?? '');
    if (!target || target.authorId !== m.authorId || target.unsent) continue;
    if (m.unsend) {
      // Unsending takes the words back on every device, earlier versions included.
      target.history = [];
      target.text = '';
      target.unsent = true;
    } else {
      target.history.push(target.text);
      target.text = m.text;
      target.edited = true;
    }
  }
  return [...rows.values()];
}

// ---------------------------------------------------------------------------------------------
// Encryption
// ---------------------------------------------------------------------------------------------

/** Why a message or key couldn't be opened. The message says what went wrong in plain words. */
export class ChatCryptoError extends Error {}

/** What travels and is stored on the server: never the text, the reply or what it's about. */
export interface SealedMessage {
  v: 1;
  threadId: string;
  keyVersion: number;
  id: string;
  authorId: string;
  deviceId: string;
  lamport: number;
  /** Base64. */
  iv: string;
  /** Base64 AES-GCM ciphertext of the message body. */
  ct: string;
  /** Base64 Ed25519 signature over the header, iv and ciphertext. */
  sig: string;
}

/** A conversation key encrypted to one device. */
export interface WrappedKey {
  threadId: string;
  keyVersion: number;
  deviceId: string;
  /** The sender's one-time X25519 public key. */
  epk: JsonWebKey;
  iv: string;
  ct: string;
}

const subtle = (): SubtleCrypto => globalThis.crypto.subtle;
const encoder = new TextEncoder();
const enc = { encode: (s: string): Bytes => encoder.encode(s) as Bytes };
const dec = new TextDecoder();

function toB64(bytes: ArrayBuffer | Uint8Array): string {
  const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let s = '';
  for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]);
  return btoa(s);
}
/** Bytes backed by a plain ArrayBuffer, as WebCrypto's types expect. */
type Bytes = Uint8Array<ArrayBuffer>;

function fromB64(s: string): Bytes {
  const bin = atob(s);
  const u = new Uint8Array(new ArrayBuffer(bin.length));
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
}
function randomBytes(n: number): Bytes {
  return globalThis.crypto.getRandomValues(new Uint8Array(new ArrayBuffer(n)));
}

/** New key pairs for this device. Private keys are non-extractable, so they can't be copied off it. */
export async function createDeviceKeys(id: string): Promise<DeviceKeys> {
  const agree = (await subtle().generateKey({ name: 'X25519' }, false, ['deriveBits'])) as CryptoKeyPair;
  const sign = (await subtle().generateKey({ name: 'Ed25519' }, false, ['sign', 'verify'])) as CryptoKeyPair;
  return { id, agree, sign };
}

/** The public half of a device's keys, to give to the other members. */
export async function devicePublic(keys: DeviceKeys): Promise<DevicePublic> {
  return {
    id: keys.id,
    agreeKey: await subtle().exportKey('jwk', keys.agree.publicKey),
    signKey: await subtle().exportKey('jwk', keys.sign.publicKey),
  };
}

/** A new random key for one conversation (AES-256-GCM). */
export async function newThreadKey(): Promise<CryptoKey> {
  return subtle().generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
}

/** Extra data bound into every encryption, so a key or message can't be moved to another place. */
function keyContext(threadId: string, keyVersion: number, deviceId: string): Bytes {
  return enc.encode(`everriver-chat-key|v1|${threadId}|${keyVersion}|${deviceId}`);
}

async function wrappingKey(shared: ArrayBuffer, info: Bytes): Promise<CryptoKey> {
  const base = await subtle().importKey('raw', shared, 'HKDF', false, ['deriveKey']);
  return subtle().deriveKey(
    { name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(32), info },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

/** Encrypt a conversation key to one member device (a one-time X25519 key, HKDF, AES-GCM). */
export async function wrapThreadKey(threadKey: CryptoKey, thread: ChatThread, to: DevicePublic): Promise<WrappedKey> {
  const recipient = await subtle().importKey('jwk', to.agreeKey, { name: 'X25519' }, false, []);
  const eph = (await subtle().generateKey({ name: 'X25519' }, true, ['deriveBits'])) as CryptoKeyPair;
  const shared = await subtle().deriveBits({ name: 'X25519', public: recipient }, eph.privateKey, 256);
  const info = keyContext(thread.id, thread.keyVersion, to.id);
  const kek = await wrappingKey(shared, info);
  const iv = randomBytes(12);
  const raw = await subtle().exportKey('raw', threadKey);
  const ct = await subtle().encrypt({ name: 'AES-GCM', iv, additionalData: info }, kek, raw);
  return {
    threadId: thread.id,
    keyVersion: thread.keyVersion,
    deviceId: to.id,
    epk: await subtle().exportKey('jwk', eph.publicKey),
    iv: toB64(iv),
    ct: toB64(ct),
  };
}

/** Open a conversation key that was encrypted to this device. */
export async function unwrapThreadKey(wrapped: WrappedKey, me: DeviceKeys): Promise<CryptoKey> {
  if (wrapped.deviceId !== me.id) throw new ChatCryptoError('This key was sent to a different device.');
  try {
    const eph = await subtle().importKey('jwk', wrapped.epk, { name: 'X25519' }, false, []);
    const shared = await subtle().deriveBits({ name: 'X25519', public: eph }, me.agree.privateKey, 256);
    const info = keyContext(wrapped.threadId, wrapped.keyVersion, wrapped.deviceId);
    const kek = await wrappingKey(shared, info);
    const raw = await subtle().decrypt({ name: 'AES-GCM', iv: fromB64(wrapped.iv), additionalData: info }, kek, fromB64(wrapped.ct));
    return subtle().importKey('raw', raw, { name: 'AES-GCM' }, true, ['encrypt', 'decrypt']);
  } catch {
    throw new ChatCryptoError("This conversation key couldn't be opened on this device.");
  }
}

/** The header fields, in a fixed order, as signed and bound into the encryption. */
function header(m: Omit<SealedMessage, 'iv' | 'ct' | 'sig'>): Bytes {
  return enc.encode(JSON.stringify([m.v, m.threadId, m.keyVersion, m.id, m.authorId, m.deviceId, m.lamport]));
}
function signedBytes(head: Bytes, iv: string, ct: string): Bytes {
  return enc.encode(`${dec.decode(head)}|${iv}|${ct}`);
}

/** The parts of a message that are encrypted. */
type Body = Pick<ChatMessage, 'at' | 'text' | 'replyTo' | 'about' | 'edits' | 'unsend'>;

/** Encrypt and sign a message with the conversation key and this device's signing key. */
export async function sealMessage(m: ChatMessage, threadKey: CryptoKey, thread: ChatThread, me: DeviceKeys): Promise<SealedMessage> {
  if (m.threadId !== thread.id) throw new ChatCryptoError('This message belongs to a different conversation.');
  if (m.deviceId !== me.id) throw new ChatCryptoError('A message can only be sealed by the device that wrote it.');
  const head = { v: 1 as const, threadId: thread.id, keyVersion: thread.keyVersion, id: m.id, authorId: m.authorId, deviceId: m.deviceId, lamport: m.lamport };
  const body: Body = { at: m.at, text: m.text, replyTo: m.replyTo, about: m.about, edits: m.edits, unsend: m.unsend };
  const iv = randomBytes(12);
  const ct = await subtle().encrypt({ name: 'AES-GCM', iv, additionalData: header(head) }, threadKey, enc.encode(JSON.stringify(body)));
  const ivB = toB64(iv);
  const ctB = toB64(ct);
  const sig = await subtle().sign({ name: 'Ed25519' }, me.sign.privateKey, signedBytes(header(head), ivB, ctB));
  return { ...head, iv: ivB, ct: ctB, sig: toB64(sig) };
}

/**
 * Check and open a sealed message. It is refused unless the author is in the conversation, the
 * device is one of the author's, the signature is that device's, and the ciphertext is intact.
 */
export async function openMessage(s: SealedMessage, threadKey: CryptoKey, thread: ChatThread, members: ChatMember[]): Promise<ChatMessage> {
  if (s.v !== 1) throw new ChatCryptoError('This message uses a newer format than this app understands.');
  if (s.threadId !== thread.id) throw new ChatCryptoError('This message belongs to a different conversation.');
  if (s.keyVersion !== thread.keyVersion) throw new ChatCryptoError('This message uses a different key version of the conversation.');
  if (!thread.memberIds.includes(s.authorId)) throw new ChatCryptoError("The sender isn't in this conversation.");
  const author = members.find((m) => m.id === s.authorId);
  const device = author?.devices.find((d) => d.id === s.deviceId);
  if (!device) throw new ChatCryptoError("The device that sent this isn't one of the sender's devices.");
  const head = header(s);
  const verifyKey = await subtle().importKey('jwk', device.signKey, { name: 'Ed25519' }, false, ['verify']);
  const ok = await subtle().verify({ name: 'Ed25519' }, verifyKey, fromB64(s.sig), signedBytes(head, s.iv, s.ct));
  if (!ok) throw new ChatCryptoError("The signature doesn't match: this message may have been changed or forged.");
  let body: Body;
  try {
    const plain = await subtle().decrypt({ name: 'AES-GCM', iv: fromB64(s.iv), additionalData: head }, threadKey, fromB64(s.ct));
    body = JSON.parse(dec.decode(plain)) as Body;
  } catch {
    throw new ChatCryptoError("This message couldn't be decrypted with this conversation's key.");
  }
  return { id: s.id, threadId: s.threadId, authorId: s.authorId, deviceId: s.deviceId, lamport: s.lamport, ...body };
}

/**
 * Who must receive the conversation key: every device of every member. When someone leaves or is
 * removed, a new key (keyVersion + 1) goes to the rest, so they can't read what comes after.
 */
export function keyRecipients(thread: ChatThread, members: ChatMember[]): DevicePublic[] {
  const ids = new Set(thread.memberIds);
  return members.filter((m) => ids.has(m.id)).flatMap((m) => m.devices);
}

/** The same conversation with someone removed and a new key version, ready for a new key. */
export function withoutMember(thread: ChatThread, memberId: string): ChatThread {
  return { ...thread, memberIds: thread.memberIds.filter((id) => id !== memberId), keyVersion: thread.keyVersion + 1 };
}
