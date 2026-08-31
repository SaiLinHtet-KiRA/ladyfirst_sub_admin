# LadyFirst Admin Website Redevelopment Handoff

Last verified: 2026-08-31

This document is the implementation handoff for rebuilding the LadyFirst internal
operations website. It describes what the current website does, which backend API
to use for each case, the important request and response contracts, and the rules
that must be preserved in the replacement.

The current website is an **internal staff/admin dashboard**. It is not the public
LadyFirst customer marketplace and it is not the courier mobile application.

## 1. Source of truth

The handoff was derived from both repositories:

- Current web client: `ladyfirst_frontend/src/`
- Backend routes: `ladyfirst_backend/accounts/urls.py`
- Backend behavior: `ladyfirst_backend/accounts/views.py`
- API response shapes: `ladyfirst_backend/accounts/serializers.py`
- Money-contract admin behavior:
  `ladyfirst_backend/accounts/admin_views_money_contract.py`

The live Django schema is also exposed at:

- Swagger: `https://x.ladyfirst.me/swagger/`
- ReDoc: `https://x.ladyfirst.me/redoc/`

Treat the backend implementation as authoritative when this document and the
running API disagree.

## 2. Product scope

The replacement website must support these staff workflows:

1. Admin authentication and logout.
2. Product search, filtering, detail, editing, and upload on behalf of a seller.
3. User review and courier selection.
4. Order review, status changes, courier assignment, proof-of-delivery review,
   and item-level fulfillment review.
5. Wallet and wallet-transaction review, including withdrawal decisions.
6. Coupon and coupon-usage review.
7. Donation, relist, and return payment review.
8. Send-To-Us package, session, photo, pickup, and courier review.
9. Pickup schedule review.
10. Money-contract slip review and real-time payment-session updates.

The current dashboard is mostly read-only. The mutations currently implemented
are product create/edit, order status update, delivery/pickup courier assignment,
wallet withdrawal approval/rejection, and money-contract payment decisions.

## 3. Technical baseline

The current frontend uses:

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- Browser `fetch` through `src/lib/api.js`
- JWT access/refresh values in `localStorage`
- JWT cookies set by the Django backend
- One authenticated WebSocket stream for money-contract updates

The new frontend may improve the internal architecture, but it must preserve the
API contracts and operational rules described below.

## 4. API base URL

All REST paths in this document are relative to:

```text
https://x.ladyfirst.me/api/auth
```

Configure it with:

```env
NEXT_PUBLIC_API_BASE_URL=https://x.ladyfirst.me/api/auth
```

Local development normally uses:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000/api/auth
```

Do not include a trailing slash requirement in the client; normalize the base URL
and endpoint path when joining them.

## 5. Authentication contract

### Login

Use `POST /login/` when a staff member submits the login form.

Request:

```json
{
  "email": "admin@example.com",
  "password": "secret"
}
```

`fcm_token` is optional and is not used by the current website.

Successful response:

```json
{
  "access": "<jwt-access-token>",
  "refresh": "<jwt-refresh-token>",
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@example.com",
    "phone_number": "+66...",
    "is_setup_complete": true,
    "is_courier": false
  }
}
```

The backend also sets `ladyfirst_access` and `ladyfirst_refresh` cookies. Save the
returned tokens only if the chosen frontend security design still needs them.

Important: `/login/` accepts any valid active user. Admin endpoints separately
enforce Django `IsAdminUser`. A non-staff account can therefore log in but will get
`403 Forbidden` from admin endpoints. The redesigned login/session flow should
show a clear “staff access required” state instead of presenting a broken dashboard.

### Authenticated requests

The current client sends both:

```http
Authorization: Bearer <access-token>
credentials: include
Accept: application/json
```

This permits bearer-token auth and backend cookie auth. For JSON mutations, add:

```http
Content-Type: application/json
```

Do not manually set `Content-Type` for `FormData`; the browser must add the
multipart boundary.

### Token refresh

The backend provides `POST /token/refresh/` with:

```json
{
  "refresh": "<jwt-refresh-token>"
}
```

The current frontend does not use it. The replacement should either implement one
central refresh-and-retry flow or use a cookie-only server session approach. Do not
leave refresh handling scattered across pages.

### Logout

Use `POST /logout/`. The safest request is:

```json
{
  "refresh": "<jwt-refresh-token>"
}
```

The current frontend sends `{}` and relies on the refresh cookie. After the request,
clear all client session state even if the network request fails.

### Authorization summary

| API family | Required access |
| --- | --- |
| `/admin/**` | Authenticated Django staff user |
| Product upload/edit | Authenticated seller; staff may act for another seller |
| Product/category/tag/size/color/condition reads | Public or authenticated, depending on endpoint |
| `/users/` | Currently public in the backend; the admin site uses it |
| WebSocket event stream | JWT token in the WebSocket query string |

## 6. Common frontend behavior

Centralize these behaviors in one API layer:

1. Join the base URL and endpoint safely.
2. Add auth and `Accept` headers.
3. Include credentials when cookie auth is used.
4. Parse JSON, but tolerate text/HTML error responses.
5. Map `401` to session refresh or logout.
6. Map `403` to a staff-permission message.
7. Read DRF validation errors from `detail`, `error`, field arrays, or field strings.
8. Support `AbortController` so requests are cancelled when a page unmounts.
9. Never retry a financial mutation automatically unless it is known to be
   idempotent.

Typical response handling:

```js
const response = await apiFetch(path, options);
const text = await response.text();

let data;
try {
  data = text ? JSON.parse(text) : null;
} catch {
  data = text;
}

if (!response.ok) {
  throw new Error(
    data?.detail || data?.error || "The request could not be completed.",
  );
}
```

## 7. Page-to-API map

This is the quick reference for deciding which API to call for each screen or user
action.

| Website route/case | Method and API path | Purpose |
| --- | --- | --- |
| `/login` | `POST /login/` | Authenticate the operator |
| Dashboard logout | `POST /logout/` | End backend and frontend sessions |
| `/products` | `GET /products/` | Paginated product search/list |
| `/products/[id]` | `GET /products/{id}/` | Load product detail |
| Product edit submit | `PATCH /products/{id}/` | Update product fields, tags, measurements, and images |
| `/products/upload` | `POST /products/upload/` | Staff uploads a product for a selected seller |
| Product form catalog | `GET /categories/`, `/tags/`, `/sizes/`, `/colors/`, `/conditions/` | Populate form choices |
| Seller selector | `GET /users/` | Populate seller options |
| `/users` | `GET /users/` | User directory |
| Courier selector | `GET /users/`, then filter `is_courier` | Populate courier options |
| `/orders` | `GET /admin/orders/` | Admin order list |
| `/orders/[id]` | `GET /admin/orders/{id}/` | Full order, items, proof, and issue data |
| Order status action | `POST /admin/orders/{id}/update-status/` | Change fulfillment status |
| Delivery courier action | `POST /admin/orders/{id}/assign-courier/` | Assign or unassign delivery courier |
| `/wallets` | `GET /admin/wallets/` | List system and user wallets |
| `/wallet-transactions` | `GET /admin/wallet/transactions/` | List/filter wallet ledger entries |
| `/wallet-transactions/[id]` | `GET /admin/wallet/transactions/{id}/` | Inspect one ledger entry |
| Withdrawal decision | `POST /admin/wallet/transactions/{id}/update-status/` | Approve or reject a pending withdrawal |
| `/coupons` | `GET /admin/coupons/` | Coupon list |
| `/coupon-usages` | `GET /admin/coupon-usages/` | Coupon redemption audit |
| `/donation-payments` | `GET /admin/donation-payments/` | Donation payment/slip review list |
| `/relist-payments` | `GET /admin/relist-payments/` | Relist payment/slip review list |
| `/return-payments` | `GET /admin/return-payments/` | Return payment and shipping review list |
| `/pickup-schedules` | `GET /admin/pickup-schedules/` | Pickup booking audit |
| `/send-to-us/packages` | `GET /admin/sendus/packages/` | Package configuration review |
| `/send-to-us/sessions` | `GET /admin/sendus/sessions/` | Send-To-Us session list |
| `/send-to-us/sessions/[id]` | `GET /admin/sendus/sessions/{id}/` | Session, pickup, and box-photo detail |
| Pickup courier action | `POST /admin/sendus/sessions/{id}/assign-pickup-courier/` | Assign/unassign pickup courier |
| `/money-contract-payments` | `GET /admin/money-contract/payments/` | Payment-session queue |
| `/money-contract-payments/[id]` | `GET /admin/money-contract/payments/{id}/` | Payment/slip detail |
| Verify money-contract payment | `POST /admin/money-contract/payments/{id}/approve/` | Approve payment and start/join contract |
| Credit losing payment | `POST /admin/money-contract/payments/{id}/reject-credit/` | Cancel and credit funds to the user wallet |
| Reject invalid slip | `POST /admin/money-contract/payments/{id}/reject-invalid/` | Cancel without wallet credit |
| Money-contract live updates | `WS /ws/events/stream/?token={access}` | Receive session updates |

The `/` dashboard and `/send-to-us` hub are navigation pages and do not load
dashboard metrics from the backend today.

## 8. Product APIs

### Product list

Use `GET /products/`.

Current page query:

```text
?page=1&limit=20&keyword=dress&status=active
```

Supported backend query parameters:

| Parameter | Meaning |
| --- | --- |
| `page` | Page number |
| `limit` | Page size |
| `keyword` | Searches title, category, description, and tag name |
| `status` | One or comma-separated product statuses |
| `seller` or `seller_id` | Filter by seller ID |
| `price_range` | `minimum_maximum`, for example `100_500` |
| `sort_by` | `a_z`, `z_a`, `low_to_high`, `high_to_low`, `date-asc`, `date-desc` |
| `category` | Category ID |
| `condition` | Condition code |
| `size` | Size code |
| `color` | Color code |
| `tags` | Comma-separated tag names |

Product statuses are:

```text
active, sold, pending, expired, destroyed, donated, returned, bidding
```

Paginated response envelope:

```json
{
  "current_page": 1,
  "total_pages": 4,
  "found_products": 73,
  "limit": 20,
  "has_next_page": true,
  "products": []
}
```

Important product fields include `id`, `seller`, `seller_details`, `images`,
`title`, `product_slug`, `status`, `description`, prices, bidding values, `size`,
`condition`, `color`, `category`, `category_name`, `quantity`, `tags`, measurements,
and warehouse fields.

### Product form reference data

Call these in parallel when opening create/edit forms:

- `GET /categories/` returns category objects, including `id` and `title`.
- `GET /tags/` returns tag objects, including `id` and `name`.
- `GET /sizes/` returns `[{"size": "..."}]`.
- `GET /colors/` returns `[{"color": "..."}]`.
- `GET /conditions/` returns `[{"condition": "..."}]`.
- `GET /users/` returns seller candidates and their measurements.

### Staff product upload

Use `POST /products/upload/` with `FormData`.

Current form fields:

| Field | Required/current behavior |
| --- | --- |
| `seller_id` | Required for admin upload on behalf of seller |
| `title` | Required |
| `description` | Required |
| `quantity` | Defaults to `1` in the frontend |
| `size` | Required by current form |
| `color` | Required by current form |
| `condition` | Required |
| `category` | Required category ID |
| `second_hand_price` | Required by current form |
| `original_price` | Optional |
| `use_seller_measurements` | `true` or `false` |
| Measurement fields | Optional numeric strings |
| `tag_names` | Repeat once per tag; maximum 10 |
| `uploaded_images` | Repeat once per image; maximum 6 |

Measurement keys currently supported:

```text
width_cm, height_cm, depth_cm, start_drop_cm,
chest_bust, waist, hip, shoulder, sleeve, inseam,
foot_size_us, top_length, bottom_length
```

The successful product response also provides warehouse placement information:

```text
warehouse_zone
warehouse_location_code
warehouse_barcode
warehouse_assigned_at
warehouse_display
```

### Product detail and edit

- Load with `GET /products/{id}/`.
- Save with `PATCH /products/{id}/` and `FormData`.

For image changes:

- Repeat `uploaded_images` for new files.
- Repeat `delete_image_ids` for existing image IDs to remove.
- The final image count cannot exceed six.

For tag replacement, repeat `tag_names`. Sending the tag field replaces the
product’s existing tag relationship.

Only the product seller or a staff user may update a product. Price updates are
restricted while a product is bidding.

## 9. User API

Use `GET /users/` for the current user directory, seller dropdown, and courier
dropdown.

Useful response fields:

```text
id, username, email, is_courier, profile_picture,
phone_number, country, province, district, postal_code,
is_setup_complete, sold_count, active_count,
sold_count_human, active_count_human,
chest_bust, waist, hip, inseam, foot_size_us, full_address
```

For courier selectors, filter the response to `is_courier === true`.

Security note: this endpoint currently has `AllowAny` backend permission even
though it exposes personal and measurement data. The replacement frontend cannot
fix that by hiding the request. The backend should add a staff-only user/courier
endpoint before production hardening.

## 10. Order APIs and workflow

### List and detail

- `GET /admin/orders/` returns an unpaginated array, newest first.
- `GET /admin/orders/{id}/` returns one order.

Core order fields:

```text
id, buyer, buyer_email, total_amount, status, payment_status,
payment_intent_id, created_at, updated_at,
shipping_address, shipping_address_summary,
assigned_courier, assigned_courier_email, courier_assigned_at,
delivery_proof_uploaded_at, delivery_proof_image_url,
issue_reports, latest_issue_report, item_count, items, receipt_image_url
```

Each item includes:

```text
id, product, product_title, seller_email, quantity, price_at_purchase,
is_out_for_delivery, is_delivered, is_no_complaints, is_money_ready
```

### Update order status

Use `POST /admin/orders/{id}/update-status/`:

```json
{
  "status": "out_for_delivery"
}
```

Valid order statuses:

```text
pending
out_for_delivery
delivered
no_complaints
money_ready
completed
cancelled
```

Changing the order status also updates the item fulfillment flags. The current
admin endpoint validates the status value but does not enforce a strict sequence;
the new UI should still require confirmation for backward or destructive changes.

### Assign or unassign the delivery courier

Assign:

```http
POST /admin/orders/{id}/assign-courier/
Content-Type: application/json

{"courier_id": 42}
```

Unassign:

```json
{}
```

The selected user must have `is_courier=true`. The successful response is the
updated full admin order object.

### Print a delivery label (backend available, not used by the current website)

Staff can request the courier-v2 label endpoint:

```text
GET /api/v2/courier/jobs/delivery-{order_id}/label
```

For example, order `123` uses:

```text
GET /api/v2/courier/jobs/delivery-123/label
```

This path is still relative to the `/api/auth` base. It returns
`application/pdf`, not JSON, and requires a shipping address plus an assigned
courier. Fetch it as a `Blob`, create a temporary object URL, and open or download
that URL. Revoke the object URL afterward. The backend generates the PDF in memory
and does not create a permanent server file.

## 11. Wallet APIs

### Wallet list

Use `GET /admin/wallets/`.

Response fields:

```text
id, is_system, name, balance, owner_email
```

### Transaction list and detail

- `GET /admin/wallet/transactions/`
- `GET /admin/wallet/transactions/{id}/`

The current UI appends a `wallet` query parameter. The view declares wallet,
status, type, search, and ordering fields, but the project does not currently
configure a DRF filter backend, so these parameters may be ignored by the running
backend. Treat server-side wallet filtering as a backend task to verify or fix;
do not assume it works based only on the frontend implementation.

Transaction fields:

```text
wallet_id, wallet_name, wallet_owner_email,
id, tx_type, status, amount, sign, running_balance,
reference, note, meta, idempotency_key, created_at
```

### Review a withdrawal

Use `POST /admin/wallet/transactions/{id}/update-status/`:

```json
{"status": "approved"}
```

or:

```json
{"status": "rejected"}
```

Rules enforced by the backend:

- Only `withdraw` transactions may be reviewed.
- Only a `pending` transaction may be changed.
- Rejection credits the amount back to the user’s wallet.
- The action is financial; require a confirmation dialog and disable duplicate
  submission while it is running.

## 12. Coupon and payment audit APIs

These are currently read-only staff lists.

### Coupons

`GET /admin/coupons/`

Fields: `id`, `user`, `user_email`, `code`, `amount`, `valid_until`,
`is_active`, `created_at`.

### Coupon usages

`GET /admin/coupon-usages/`

Fields: `id`, `coupon`, `coupon_code`, `coupon_amount`, `user`, `user_email`,
`used_at`.

### Donation payments

`GET /admin/donation-payments/`

Important fields: user, product IDs/count, fee total, wallet deduction, QR amount,
status, receipt image URL, review metadata, notes, and timestamps.

### Relist payments

`GET /admin/relist-payments/`

The response is similar to donation payments and includes product IDs/count, fee,
wallet deduction, QR amount, status, receipt, notes, and review metadata.

### Return payments

`GET /admin/return-payments/`

In addition to payment fields, show `address_summary`, `shipping_method_name`,
`delivery_fee`, `coupon_used`, and `remaining_amount`.

The current website does not expose approve/reject mutations for donation, relist,
or return payments. Do not invent buttons without first agreeing on the required
backend workflow.

## 13. Send-To-Us and pickup APIs

### Package list

Use `GET /admin/sendus/packages/`.

Fields:

```text
id, name, min_items, max_items, price, is_active
```

### Session list and detail

- `GET /admin/sendus/sessions/`
- `GET /admin/sendus/sessions/{id}/`

Fields:

```text
id, order_id, status, created_at,
user, user_email, package, package_name,
line_id, phone, pickup_date, pickup_time_slot,
pickup_assigned_courier, pickup_assigned_courier_email,
pickup_courier_assigned_at, address, photos
```

Each photo contains `id`, absolute `image` URL, and `uploaded_at`.

Session statuses:

```text
draft, scheduled, out_for_pickup, picked_up, cancelled
```

### Assign or unassign pickup courier

Use `POST /admin/sendus/sessions/{id}/assign-pickup-courier/`.

Assign:

```json
{"courier_id": 42}
```

Unassign:

```json
{}
```

The selected user must be a courier. Do not confuse this with the order delivery
courier endpoint; they assign different jobs.

### Pickup schedule audit

Use `GET /admin/pickup-schedules/`.

Fields:

```text
id, user, user_email, session, session_order_id,
pickup_date, pickup_time_slot, phone, address, created_at
```

## 14. Money-contract payment workflow

### List and detail

- `GET /admin/money-contract/payments/`
- `GET /admin/money-contract/payments/{id}/`

Payment-session fields:

```text
id, payment_source, webhook_log,
user, user_email, product, product_title,
amount, slip, slip_url, ref1, is_auto,
confirmed_at, status, created_at, approved_at,
meta, qr_payload
```

Statuses used by the current dashboard:

```text
pending, paid, approved, cancelled
```

Group sessions by product. Multiple users can submit payment for the same product,
so actions must be evaluated within the product group.

### Approve and start/join the contract

Use:

```http
POST /admin/money-contract/payments/{id}/approve/
```

Backend rules:

- Only a `paid` session can be approved.
- A product can have only one approved payment session.
- If multiple paid slips exist, the earliest paid session must be processed first.
- Approval credits the user wallet and starts or joins the product contract.
- The product must currently be `active` or `bidding`.

### Reject a competing payment and credit the wallet

Use:

```http
POST /admin/money-contract/payments/{id}/reject-credit/
```

Use this for a valid paid slip that loses to another successful payment. It is only
valid for a `paid` session. The backend credits the user wallet, marks the session
`cancelled`, and prevents a second credit.

### Reject an invalid or fraudulent slip

Use:

```http
POST /admin/money-contract/payments/{id}/reject-invalid/
```

Use this when the slip is invalid or fraudulent. It accepts `pending` or `paid`
sessions, cancels the session, and does **not** credit the wallet.

These three actions move money or contract ownership. Always show a confirmation
dialog containing the user, product, amount, session ID, and exact consequence.

### Real-time updates

Connect to:

```text
wss://x.ladyfirst.me/ws/events/stream/?token=<access-token>
```

The helper derives the host from the REST base URL, so local HTTP becomes `ws` and
production HTTPS becomes `wss`.

Relevant message shape:

```json
{
  "topic": "money_contract_session",
  "data": {
    "session": {}
  }
}
```

If `data.session.id` is present, upsert the session in the list. Otherwise reload
the list. The current client reconnects three seconds after a disconnect. The new
client should add bounded exponential backoff, connection-state UI, token-expiry
handling, and a REST reload after reconnection.

## 15. Media handling

Product images, receipts, slips, delivery proof, and Send-To-Us box photos are
returned as URLs. The frontend should:

- Treat URLs as backend/R2 media resources, not local Next.js assets.
- Never expose storage credentials.
- Provide loading, broken-image, and full-screen preview states.
- Avoid logging signed URLs or sensitive image URLs.
- Configure `next/image` remote patterns if optimization is enabled; the current
  implementation uses `unoptimized` for remote operational images.

## 16. Error and empty-state requirements

Every screen must explicitly handle:

- Initial loading
- Empty result
- Network failure
- `400` validation error
- `401` expired/missing session
- `403` non-staff account
- `404` deleted or unknown record
- `409`/duplicate-action style conflicts if added later
- Backend HTML error pages caused by server/proxy failures

For mutations:

- Disable the action while pending.
- Prevent double-click submission.
- Show the backend’s specific error when safe.
- Refresh or replace the affected entity after success.
- Confirm financial, cancellation, and courier-unassignment actions.

## 17. Known issues in the current frontend

The redevelopment should not copy these problems:

1. `src/lib/api.js` references `LOCAL_API_BASE_URL`, but that constant is commented
   out. Local development crashes unless `NEXT_PUBLIC_API_BASE_URL` is set.
2. The production API URL has a hardcoded fallback. Deployment configuration should
   be explicit instead.
3. Access and refresh tokens are stored in `localStorage`, while middleware checks
   only `ladyfirst_access`. Client and server auth state can disagree.
4. Token refresh is not implemented.
5. Login does not tell the frontend whether the user is staff. Non-staff users can
   reach the shell and then receive `403` responses.
6. `/users/` is publicly readable and exposes personal data. This needs backend
   hardening, not just a UI change.
7. Most admin lists are unpaginated and filtered in the browser. This will become
   slow as data grows.
8. The order UI omits the valid `money_ready` status even though the backend and
   order items support it.
9. API parsing/error logic is duplicated in nearly every page.
10. The dashboard cards show labels rather than live aggregate metrics.
11. There are no meaningful frontend tests for authentication, permissions,
    financial actions, or primary workflows.
12. Most pages independently repeat session checks and layout markup instead of
    using one protected admin shell.

## 18. Recommended replacement architecture

Keep the design simple and operationally safe:

```text
src/
├── app/
│   ├── (public)/login/
│   └── (admin)/
│       ├── layout.js          # protected admin shell/navigation
│       ├── products/
│       ├── orders/
│       ├── finance/
│       └── logistics/
├── components/
├── features/
│   ├── products/
│   ├── orders/
│   ├── wallets/
│   └── money-contracts/
└── lib/
    ├── api/                   # central request client and typed contracts
    ├── auth/                  # session and refresh behavior
    └── realtime/              # WebSocket lifecycle
```

Recommended rules:

- One protected admin layout, not a session check copied into every page.
- One API client and one error type.
- Feature-level API modules instead of raw paths inside components.
- Server-side pagination/filtering for operational lists.
- URL query parameters for filters so pages are shareable and restorable.
- Confirmation dialogs and audit-friendly success messages for mutations.
- Accessible tables, keyboard operation, mobile fallback, and clear focus states.
- Tests around state transitions and money-moving actions before styling polish.

## 19. Suggested assignment phases

### Phase 1: foundation

- Environment validation
- Login/logout/session refresh
- Staff-only route guard
- Protected dashboard shell and navigation
- Central API and error handling
- Reusable table, filter, status badge, modal, image preview, and form components

### Phase 2: inventory and fulfillment

- Products list/detail/edit/upload
- Reference-data loading
- Users/couriers
- Orders list/detail/status/courier/proof views

### Phase 3: finance

- Wallets and transactions
- Withdrawal decision flow
- Coupons and coupon usages
- Donation, relist, and return audit pages
- Money-contract list/detail/actions and WebSocket updates

### Phase 4: logistics and hardening

- Send-To-Us packages/sessions/photos/courier assignment
- Pickup schedules
- Pagination and backend-assisted filters
- Accessibility, responsive behavior, tests, telemetry, and deployment runbook

## 20. Acceptance checklist

The assignment is complete when:

- A staff user can log in, refresh the browser, and remain authenticated.
- A non-staff user receives a clear access-denied experience.
- Expired access tokens refresh once or end the session cleanly.
- Every route in the page-to-API table has loading, empty, error, and success states.
- Product uploads and edits support tags, measurements, up to six images, and
  warehouse response data.
- Order status changes include all seven backend statuses.
- Delivery and pickup courier assignment use their correct separate endpoints.
- Pending withdrawal approval/rejection cannot be submitted twice.
- Money-contract actions clearly distinguish approve, reject-and-credit, and
  invalid-without-credit.
- Money-contract WebSocket reconnects and reconciles with REST.
- Sensitive payment slips and personal data are only visible to staff.
- Core workflows have automated tests.
- Production has no implicit hardcoded API environment fallback.

## 21. Files in the current frontend worth consulting

- `src/lib/api.js` — URL construction, auth header, cookie inclusion, WebSocket URL
- `src/lib/auth.js` — current browser session storage
- `src/middleware.js` — current cookie-based route protection
- `src/app/products/upload/page.js` — complete multipart product-create payload
- `src/app/products/[id]/page.js` — product-edit payload and image deletion
- `src/app/orders/[id]/page.js` — order detail and courier assignment
- `src/app/wallet-transactions/[id]/page.js` — withdrawal decisions
- `src/app/send-to-us/sessions/[id]/page.js` — pickup assignment and photo review
- `src/app/money-contract-payments/page.js` — grouped payment decisions and WebSocket

When rebuilding a screen, verify its current page and the matching backend view and
serializer together. A frontend page shows the product intent; the backend view
defines permissions and side effects; the serializer defines the wire shape.
