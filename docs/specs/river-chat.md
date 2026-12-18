# River chat and private messages

**Asked for by the owner (18 Dec 2026):** private rivers such as a family line should have a **river chat**, and members should be able to **chat privately within a river**: family members, friends and other users talking to each other over **fully encrypted messaging**.

**Status:** stage 1 ✅ (the message model and the end-to-end encryption, `src/lib/chat.ts`, with tests). Everything that sends or receives needs the backend (ROADMAP Phase 1), and so do invites and accounts. Chat is built on the same pieces as encrypted sync ([PERSONAL_SPACES.md](../PERSONAL_SPACES.md#the-next-phase)), not as a separate system.

## What it is

- **River chat:** every shared river (a family tree, Friends, a club) has one conversation that all its members are in. It's named after the river.
- **Private conversations:** any member can start a conversation with one or more other members **of the same river**, either one to one or a small group with an optional name ("Cousins").
- **Messages about the river:** a message can point at an event or a person ("about": the 1915 enlistment, Great-Gran Ada). The river then shows a 💬 mark on that event, and the person's page lists the conversation, so talk about the history sits next to it.
- **Replies, edits and unsend:** an edit keeps the earlier text visible as "edited" with its history. **Unsend** takes the words back on every device, earlier versions included, and the relay drops its sealed copy. The app is honest that someone may already have read it. "Nothing is deleted" is a rule for the public record, not for private conversations.
- **Later:** photos and voice notes as encrypted files (paid storage: owner to decide, as for synced photos), reactions, read receipts (off by default), and search on the device.

## Safety rules

These are enforced in `checkThread` on every device, and again by the server when it's built.

1. **Only people in the same river.** There's no directory, no search for users, and no way to message someone you don't already share a river with. Joining a river is by invite only (invite links and roles in PERSONAL_SPACES.md).
2. **Under-18s:** a private conversation that includes a minor must include one of their **parents or guardians** (`guardianIds`). A minor with no guardian set in the river can use only the river chat. Minors join only through an invite from a guardian.
3. **Under-16s:** before chat is opened to anyone under 16, check Australia's social media minimum age rules and eSafety's expectations for messaging features, and decide (owner, with advice) whether under-16s get chat at all.
4. **Leaving and removal:** anyone can leave a conversation. Removing a member gives the conversation a new key that they don't get (`withoutMember`, `keyVersion` + 1). They keep what they already had, and the app says so. If removal leaves a minor without a guardian in a private conversation, it becomes read-only for them.
5. **Reporting and blocking:** because messages are end-to-end encrypted, the server can't read or scan them. A reader can **report** a message: their device sends the opened message with its signature (which proves who sent it) to the river's owner or moderators, and to EverRiver only if the reporter chooses. Members can mute or block another member. The roadmap's family-group moderators (2+ to approve invites, a majority for removals) handle reports inside a river.
6. **No ads, no selling data, no training on chats.** The server can't read them anyway.

## How the encryption works

All of this is `src/lib/chat.ts`, using the browser's WebCrypto. There's no extra library.

- **Device keys:** each device makes an X25519 key pair (for receiving keys) and an Ed25519 key pair (for signing). The private halves are created non-extractable, so they can't be copied off the device. These are the same device keys that encrypted sync will use.
- **A key per conversation:** each conversation, the river chat included, has its own random AES-256-GCM key. It's sent to every device of every member, encrypted to that device. This uses a one-time X25519 key, HKDF-SHA-256 and AES-GCM, bound to the conversation, key version and device (`wrapThreadKey` / `unwrapThreadKey`). Someone in the river but not in a private conversation never gets its key.
- **Messages:** the text, the time, the reply, the "about" link, and any edit or unsend are encrypted with the conversation key. The header (conversation, key version, message id, author, device and Lamport clock) is bound into the encryption, and the whole thing is signed by the sending device (`sealMessage`).
- **Opening:** a device refuses a message unless the author is in the conversation, the device is one of the author's, the signature checks out and the ciphertext is intact (`openMessage`). A compromised server can't forge, change or move messages.
- **Order:** Lamport clocks, then device and id, so every device shows the same order whatever its clock says.

### What the server will see

The server will see who is in which conversation, when messages are sent, how big they are, and the device public keys. It won't see what anyone says, what a message is about, or names given to private groups. Group names will be encrypted with the conversation key when sync is built.

### Limits to be honest about

- **No forward secrecy yet:** if someone stole a device *and* the stored ciphertext, they could read that conversation's past messages up to the current key version. Keys change whenever someone leaves or is removed. A ratcheting protocol, ideally **MLS** (the IETF standard for group messaging, RFC 9420), is the planned upgrade once chat is live.
- **A lost device:** revoke it from another device. That rotates the keys of every conversation it was in.
- **Unsend can't reach a screen someone has already read.**

## What the backend must add

Listed in `claude/backend-requirements.md` too.

- Accounts and a device registry (public keys only), shared with encrypted sync.
- A relay that stores and forwards sealed messages and wrapped keys: Postgres plus a WebSocket for live delivery. Messages wait on the relay for devices that are offline.
- Server-side checks of the safety rules: membership and the guardian rule.
- Push notifications ("New message in Wright family"), with no message text in them. Web push needs a key pair on the server. **That's a secret key, so the owner decides.**
- **Hosting is the owner's decision**, because it's a paid service (for example a Render web service with Postgres, which the backend plan already assumes).

**Alternative considered:** Matrix, an open standard with end-to-end encryption. It would need its own server and separate accounts, and it doesn't know about rivers, roles or the guardian rule. Building on our own relay keeps one set of keys and invites for sync, sharing and chat, and can move to MLS later.

## Stages

1. ✅ The model and encryption (`chat.ts`, 14 tests): conversations, membership and guardian rules, ordering, edits and unsend, and sealing and opening messages.
2. ⬜ On the device: a `chat` store in IndexedDB, plus the screens: 💬 on a shared river's page, the conversation list, the conversation itself, "about this event" from an event or person, and the 💬 marks on the river.
3. ⬜ With the backend: accounts, invites, the relay and live delivery, together with encrypted sync.
4. ⬜ Push notifications, photos and voice notes, reports and moderation, and the MLS upgrade.
