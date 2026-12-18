import { describe, expect, it } from 'vitest';
import {
  ChatCryptoError,
  checkThread,
  createDeviceKeys,
  devicePublic,
  keyRecipients,
  newThreadKey,
  nextLamport,
  openMessage,
  privateThread,
  riverThread,
  sealMessage,
  shownMessages,
  threadsFor,
  unwrapThreadKey,
  withoutMember,
  wrapThreadKey,
  type ChatMember,
  type ChatMessage,
} from './chat';

// Made-up people for tests only.
function member(id: string, extra: Partial<ChatMember> = {}): ChatMember {
  return { id, name: id[0].toUpperCase() + id.slice(1), role: 'contributor', devices: [], ...extra };
}
const AT = '2026-12-18T08:00:00Z';

function msg(id: string, authorId: string, lamport: number, text: string, extra: Partial<ChatMessage> = {}): ChatMessage {
  return { id, threadId: 't1', authorId, deviceId: `${authorId}-phone`, at: AT, lamport, text, ...extra };
}

describe('who can be in a conversation', () => {
  const river = [
    member('ann', { role: 'owner' }),
    member('bob'),
    member('cat'),
    member('kid', { minor: true, guardianIds: ['ann'] }),
    member('teen', { minor: true }),
  ];

  it('puts everyone in the river chat', () => {
    const t = riverThread('s1', river, 'ann', AT);
    expect(t.memberIds).toEqual(['ann', 'bob', 'cat', 'kid', 'teen']);
    expect(t.id).toBe('chat:river:s1');
  });

  it('lets adults in the river talk privately', () => {
    const { thread, problems } = privateThread('s1', 't1', ['bob'], river, 'cat', AT);
    expect(problems).toEqual([]);
    expect(thread?.memberIds).toEqual(['cat', 'bob']);
  });

  it('refuses people who are not in the river', () => {
    expect(checkThread('private', ['ann', 'stranger'], river)).toEqual(["stranger isn't a member of this river."]);
  });

  it("needs a guardian in a minor's private conversation", () => {
    expect(privateThread('s1', 't2', ['kid'], river, 'bob', AT).problems[0]).toMatch(/must include a parent or guardian/);
    expect(privateThread('s1', 't3', ['kid', 'ann'], river, 'bob', AT).problems).toEqual([]);
    expect(privateThread('s1', 't4', ['kid'], river, 'ann', AT).problems).toEqual([]);
  });

  it('keeps a minor with no guardian set to the river chat', () => {
    expect(checkThread('private', ['ann', 'teen'], river)[0]).toMatch(/only use the river chat/);
  });

  it('lists only the conversations a member is in', () => {
    const river1 = riverThread('s1', river, 'ann', AT);
    const priv = privateThread('s1', 't1', ['bob'], river, 'cat', AT).thread!;
    expect(threadsFor('ann', [river1, priv]).map((t) => t.id)).toEqual(['chat:river:s1']);
    expect(threadsFor('bob', [river1, priv])).toHaveLength(2);
  });
});

describe('order, edits and unsends', () => {
  it('orders by Lamport clock whatever the device clocks say', () => {
    const shown = shownMessages([msg('b', 'bob', 2, 'second', { at: '2020-01-01T00:00:00Z' }), msg('a', 'ann', 1, 'first')]);
    expect(shown.map((m) => m.text)).toEqual(['first', 'second']);
    expect(nextLamport([{ lamport: 4 }, { lamport: 9 }])).toBe(10);
  });

  it("applies an author's edit and keeps the earlier text", () => {
    const shown = shownMessages([msg('a', 'ann', 1, 'helo'), msg('e', 'ann', 2, 'hello', { edits: 'a' })]);
    expect(shown).toHaveLength(1);
    expect(shown[0]).toMatchObject({ text: 'hello', edited: true, history: ['helo'] });
  });

  it("ignores someone else's edit or unsend", () => {
    const shown = shownMessages([msg('a', 'ann', 1, 'mine'), msg('e', 'bob', 2, 'yours now', { edits: 'a' }), msg('u', 'bob', 3, '', { unsend: 'a' })]);
    expect(shown[0]).toMatchObject({ text: 'mine', edited: false, unsent: false });
  });

  it('takes back an unsent message, earlier versions too, and stops later edits', () => {
    const shown = shownMessages([msg('a', 'ann', 1, 'oops'), msg('u', 'ann', 2, '', { unsend: 'a' }), msg('e', 'ann', 3, 'back', { edits: 'a' })]);
    expect(shown[0]).toMatchObject({ text: '', unsent: true, history: [] });
  });
});

describe('end-to-end encryption', () => {
  async function setup() {
    const annKeys = await createDeviceKeys('ann-phone');
    const bobKeys = await createDeviceKeys('bob-laptop');
    const catKeys = await createDeviceKeys('cat-phone');
    const members: ChatMember[] = [
      member('ann', { devices: [await devicePublic(annKeys)] }),
      member('bob', { devices: [await devicePublic(bobKeys)] }),
      member('cat', { devices: [await devicePublic(catKeys)] }),
    ];
    const thread = privateThread('s1', 't1', ['bob'], members, 'ann', AT).thread!;
    const key = await newThreadKey();
    return { annKeys, bobKeys, catKeys, members, thread, key };
  }

  it('lets the people in a conversation read it', async () => {
    const { annKeys, bobKeys, members, thread, key } = await setup();
    const recipients = keyRecipients(thread, members);
    expect(recipients.map((d) => d.id)).toEqual(['ann-phone', 'bob-laptop']);
    const wrapped = await wrapThreadKey(key, thread, recipients[1]);
    const bobKey = await unwrapThreadKey(wrapped, bobKeys);

    const m: ChatMessage = { id: 'm1', threadId: 't1', authorId: 'ann', deviceId: 'ann-phone', at: AT, lamport: 1, text: 'Found Grandad’s ship record!', about: { kind: 'person', id: 'p1' } };
    const sealed = await sealMessage(m, key, thread, annKeys);
    expect(JSON.stringify(sealed)).not.toContain('ship');
    expect(JSON.stringify(sealed)).not.toContain('p1');
    expect(await openMessage(sealed, bobKey, thread, members)).toEqual(m);
  });

  it('keeps everyone else out', async () => {
    const { catKeys, members, thread, key } = await setup();
    const wrappedForBob = await wrapThreadKey(key, thread, members[1].devices[0]);
    await expect(unwrapThreadKey(wrappedForBob, catKeys)).rejects.toThrow(ChatCryptoError);
    await expect(unwrapThreadKey({ ...wrappedForBob, deviceId: 'cat-phone' }, catKeys)).rejects.toThrow(/couldn't be opened/);
    const otherKey = await newThreadKey();
    const sealed = await sealMessage({ id: 'm1', threadId: 't1', authorId: 'bob', deviceId: 'bob-laptop', at: AT, lamport: 1, text: 'hi' }, key, thread, (await setup()).bobKeys);
    await expect(openMessage(sealed, otherKey, thread, members)).rejects.toThrow(ChatCryptoError);
  });

  it('refuses changed, forged or outside messages', async () => {
    const { annKeys, catKeys, members, thread, key } = await setup();
    const sealed = await sealMessage({ id: 'm1', threadId: 't1', authorId: 'ann', deviceId: 'ann-phone', at: AT, lamport: 1, text: 'hi' }, key, thread, annKeys);
    const flipped = sealed.ct.startsWith('A') ? 'B' + sealed.ct.slice(1) : 'A' + sealed.ct.slice(1);
    await expect(openMessage({ ...sealed, ct: flipped }, key, thread, members)).rejects.toThrow(/signature/);
    await expect(openMessage({ ...sealed, lamport: 99 }, key, thread, members)).rejects.toThrow(/signature/);
    await expect(openMessage({ ...sealed, authorId: 'bob' }, key, thread, members)).rejects.toThrow(/sender's devices/);
    // Cat isn't in the conversation, so even a correctly signed message from her is refused.
    const fromCat = await sealMessage({ id: 'm2', threadId: 't1', authorId: 'cat', deviceId: 'cat-phone', at: AT, lamport: 2, text: 'let me in' }, key, thread, catKeys);
    await expect(openMessage(fromCat, key, thread, members)).rejects.toThrow(/isn't in this conversation/);
  });

  it('moves to a new key version when someone is removed', async () => {
    const { members, thread } = await setup();
    const after = withoutMember(thread, 'bob');
    expect(after.keyVersion).toBe(2);
    expect(keyRecipients(after, members).map((d) => d.id)).toEqual(['ann-phone']);
  });
});
