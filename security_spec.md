# Singo Group Security Specification

## 1. Data Invariants
1. Public visitors may submit inquiries, bulk dairy/poultry orders, investor document requests, and healthcare diagnostic requests to `/submissions/{submissionId}` ONLY with `status == 'new'`, `adminNotes == ''`, and server-enforced timestamps (`createdAt == request.time`, `updatedAt == request.time`).
2. PII (`contactEmail`, `contactPhone`, `contactName`, `message`) stored in `/submissions/{submissionId}` must NEVER be readable (`get` or `list`) by unauthenticated visitors or non-admin authenticated users.
3. Only verified Singo Group administrators (`request.auth.token.email_verified == true` and either bootstrapped `dilborhossain8@gmail.com` or existing `/admins/{uid}` document) may `get`, `list`, `update`, or `delete` `/submissions/{submissionId}`.
4. On admin update of `/submissions/{submissionId}`, `createdAt`, `submissionType`, `contactName`, `contactEmail`, `contactPhone`, `organization`, `subjectOrItem`, `quantityOrDate`, `message`, and `subsidiary` remain immutable; only `status`, `adminNotes`, and `updatedAt` may change.
5. `/admins/{adminId}` cannot be written from client SDKs to prevent self-assigned privilege escalation.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated List PII**: Unauthenticated `list` on `/submissions`.
2. **Non-Admin Authenticated List PII**: Signed-in regular user `list` on `/submissions`.
3. **Unverified Admin Email Spoof**: Signed-in user with `email == 'dilborhossain8@gmail.com'` and `email_verified == false` attempting `list` or `update`.
4. **Shadow Field Injection on Create**: Public `create` on `/submissions/{id}` adding unexpected key `isVerified: true`.
5. **Pre-Approved Status Injection on Create**: Public `create` setting `status: 'resolved'` instead of `'new'`.
6. **Pre-Filled Admin Notes on Create**: Public `create` setting `adminNotes: 'Approved'`.
7. **Forged Timestamp on Create**: Public `create` setting `createdAt` to a client-provided past Date instead of `request.time`.
8. **ID Poisoning**: Public `create` with a 200-character or special-character document ID (`../../admins/hacked`).
9. **Oversized Message String (DoW)**: Public `create` with a 10,000-character `message` exceeding `maxLength: 2000`.
10. **Invalid Email Format**: Public `create` with `contactEmail: 'not-an-email'`.
11. **Non-Admin Update Attempt**: Authenticated non-admin attempting to update `status` on `/submissions/{id}`.
12. **Self-Assigned Admin Escalation**: Authenticated non-admin attempting `setDoc` on `/admins/{uid}` with `{ role: 'admin' }`.
