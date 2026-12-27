# CyberShield Firestore Security Specification

## 1. Data Invariants
1. Every `/users/{userId}` document is strictly owned by `request.auth.uid == userId`.
2. `ownerId` must match both the path parameter `{userId}` and `request.auth.uid`, and is immutable after creation.
3. No user may list `/users` or read another user's `/users/{userId}` document.
4. No sensitive financial data, OTPs, passwords, PINs, or emails/phone numbers are stored in `/users/{userId}`.
5. `displayName` must be a non-empty string between 1 and 80 characters.
6. `preferredLang` is restricted strictly to `"en"` or `"kn"`.
7. `seniorMode` must be a boolean.
8. `createdAt` and `updatedAt` must equal `request.time` on creation; `createdAt` is immutable on update and `updatedAt` must equal `request.time`.
9. No shadow fields or role/privilege fields (such as `isAdmin`, `role`) are permitted on create or update.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. Unauthenticated read of `/users/alice`: `{}` (no auth)
2. Cross-user read: Alice (`uid: "alice"`) reads `/users/bob`
3. Collection list scraping: Alice lists `/users`
4. Identity spoofing on create: Alice writes `/users/alice` with `{ ownerId: "bob", ... }`
5. Path spoofing on create: Alice writes `/users/bob` with `{ ownerId: "alice", ... }`
6. Shadow/privilege field injection on create: `{ ownerId: "alice", displayName: "A", preferredLang: "en", seniorMode: false, isAdmin: true, createdAt: NOW, updatedAt: NOW }`
7. Oversized displayName poison: `displayName: "A".repeat(200)`
8. Invalid language enum: `preferredLang: "fr"`
9. Forged createdAt timestamp: `createdAt: "2020-01-01T00:00:00Z"`
10. Update mutating immutable `ownerId`: `{ ownerId: "bob" }`
11. Update mutating immutable `createdAt`: `{ createdAt: NOW }`
12. Shadow field injection on update: `{ displayName: "New", role: "superadmin", updatedAt: NOW }`

## 3. Audit Results
- Global default-deny catch-all: PRESENT (`match /{document=**} { allow read, write: if false; }`)
- `isValidId(userId)`: ENFORCED on `get`, `create`, `update`, `delete`
- `isValidUserProfile(incoming())`: ENFORCED on both `create` and `update`
- Strict key allowlists: `hasAll` + `hasOnly` on `create`, `affectedKeys().hasOnly(...)` on `update`
- List disabled: `allow list: if false;`
- Timestamp integrity: `request.time` strictly enforced
- PII isolation: Email and phone kept inside Firebase Auth; profile doc is owner-only
