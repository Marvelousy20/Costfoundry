# ScopeBuilt

Working name for a construction cost intelligence platform for people building homes in Nigeria. ScopeBuilt is not presented as a registered trademark. The public site does not describe the name as provisional.

The public site explains document review with a quantity surveyor responsible for the report. It is not an instant estimator, a contractor marketplace, or a guarantee of final cost. Uploaded files are not sent to an AI model. Sample figures are one illustrative four-bedroom home in Ibadan and are shared by the home page, the sample report, and the budget explainer.

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

## Routes

| Route | Access | Status |
|---|---|---|
| `/` | Public | Live |
| `/about` | Public | Live. No founders, statistics, or partnerships. |
| `/contact` | Public | Live when private storage is on. Saves an enquiry. Does not send email. |
| `/privacy`, `/terms` | Public | Live. They describe this application, not unset commercial policies. |
| `/sample-report` | Public | Live. No sample PDF; the page prints. |
| `/budget-tracking` | Public | Live explainer. Private monthly accounts are not built. |
| `/start` | Public | Live intake. `?stage=underway` preselects an active build. |
| `/request/confirmation` | Request reference | Live after a durable save. Noindex. Does not list files or email. |
| `/staff/requests` | Server token | Minimal register. Noindex. |
| `/staff/messages` | Server token | Saved contact-form enquiries. Noindex. |
| `/staff/requests/[reference]` | Server token | Request detail and private file download. |

## What a submission does

In development, a saved request is written under `.data/intake`, and a contact enquiry under `.data/contact`. Both directories are gitignored. The public form says the files are saved privately with the request. It does not describe the site as a prototype. Files are checked for type, signature, and the size safeguard (PDF, JPEG, PNG, XLSX; 8 MB each; 10 files; 24 MB together). Those limits are still a technical safeguard, not an approved document policy.

The same idempotency key returns the original reference. A changed payload with a used key is rejected. The form is kept when a save fails. Nothing is described as saved until the server has written it.

In production the file store stays off unless `INTAKE_STORE=file` and `INTAKE_STORE_PRODUCTION_APPROVED=true`. Leave the approval unset. Production upload should stay blocked until retention, deletion, malware scanning, and access rules are confirmed.

Outbound email is not sent. Payment is not collected. A proposal is not generated.

## Staff register

Set `STAFF_ACCESS_TOKEN` in the server environment, then open `/staff/requests`. The token is compared on the server and stored only as an httpOnly session cookie. Without the token, the page states that access is not configured.

The register lists saved requests and downloads files. Contact messages are listed at `/staff/messages`. Neither page triages findings, issues proposals, records payments, or signs reports.

## Manual operating checklist

Until the later phases exist, a review is handled outside the product:

1. Read the new row in the staff register and open the files.
2. If a file is unreadable or a required sheet is missing, ask under the same reference.
3. Email a proposal that names the document versions, the scope, the exclusions, the fee, and the turnaround. Do not quote a fee from this repository. The illustrative internal economics in the product specification are not public prices.
4. Record acceptance and payment in the operating records. A client redirect is not proof of payment, and this app does not verify a payment provider.
5. Deliver the signed report directly. Do not release it without reviewer sign-off.
6. Offer budget tracking only after the owner agrees a baseline. Do not seed that baseline from the high end of the sample range.

## Calculation rules

Budget math lives in `lib/domain` and is covered by `npm test`. Money is integer kobo. The sample reconciles as: quote ₦38.6m, combined allowances ₦1.4m–₦2.6m, reviewed scope ₦40.0m–₦41.2m, baseline ₦40.0m, paid ₦18.0m, unpaid ₦6.0m, still to commission ₦17.2m, projected ₦41.2m, remaining ₦23.2m, variance +₦1.2m. The approved window upgrade is inside the unpaid figure. External drainage stays unpriced and is not given a zero value.

## Imagery

No photographs are shipped. Licensed or owned photography of contemporary Nigerian houses was not in the repository, so the pages use an original courtyard diagram and document layouts. The diagram is not a survey and not a client project. See `content/assets.ts`.

The naira sign is U+20A6. next/font subsets do not include that currency character, so the glyph is rendered with a system fallback beside IBM Plex Mono figures.

## Environment

Copy `.env.example` to `.env.local`. Do not commit secrets. `NEXT_PUBLIC_SITE_URL` is only a canonical base; the production domain is unconfirmed, and the example uses localhost.

## Not built

These are later phases or unapproved decisions. The interface does not pretend they are live.

- Named reviewer, confirmed service area, published fees, and turnaround
- Customer accounts, proposal acceptance, and payment webhooks
- Customer report portal and private budget workspace
- Reviewer extraction, sign-off workflow, and report PDF generation
- Email delivery
- PostgreSQL, object storage, malware scanning, and an approved retention policy
- AI extraction. Uploaded files are not sent to a model. Public copy says so.
- Outbound email for contact replies and proposals
- A published company email until `CONTACT_EMAIL` is set

## Owner decisions still open

Do not publish these until they are decided. The public pages omit them rather than using a placeholder.

- Official company email (`CONTACT_EMAIL`)
- Final brand, domain, and whether the name is a registered mark
- Service area, named reviewer, pricing, and turnaround
- Governing law, dispute forum, and any liability cap
- Cancellation and refund rules beyond “they are written in the accepted proposal”
- File formats and size limits as an approved policy
- Retention period, deletion operations, and who performs them
- NDPC registration, a data protection officer, and a hosting country
- Whether customer documents may later be sent to an AI provider, and on what training terms
- A response-time commitment
- Payment provider and production storage approval
