# Business rivers

Any business, charity or not-for-profit can list itself. What people see:

- **On the main river**, only its founding date, on the **Business** line. The line starts hidden, like Sports and Viral moments; anyone can switch it on in River lines, and a search pick shows it for now.
- **Its founding mind map**, free for everyone, with five bubbles:
  1. **Founding story**
  2. **What they do**
  3. **Reviews**: links to the business's page on verified review sites only (Google, Trustpilot, ProductReview.com.au, Yelp, Tripadvisor, Feefo, Reviews.io, BBB). Tapping it opens a map of its own whose bubbles are those links. EverRiver hosts no reviews, and a business can't point "reviews" at its own testimonials page.
  4. **Still operating?**, kept up to date by maintainers
  5. **Credentials**: its government registration (added automatically), plus any licences, memberships or awards, each linked to the official register or awarding body
- **Its own river**: the events the business chose to add. It is labelled everywhere as **run by the business, its own story, not the sourced public record**. Fines, court cases, scandals and going public are world events: they stay on the main river with sources, and the business can't remove them.
- **Links** on the founding event and the business's own events, and **mind maps** on those events (up to 5 bubbles), show while its yearly subscription (A$10) runs. Charities and not-for-profits get them free. Reviews and credentials are always free.
- **Everyone has the same limits** (30 events, 5 ideas per event map, 10 credentials, 10 review links). Paying never makes a business bigger or higher on the river: its importance score says so in its Explain breakdown.

The code is in `src/lib/business.ts` (pure, tested), `src/components/BusinessPanel.tsx` and `BusinessForm.tsx`. The shared rules (registers, check digits, review sites, limits, when links are on) are in `scripts/lib/businessRules.mjs`, so the form and the validator can't disagree.

## How a listing gets on (until there's a backend)

1. The business fills in **List your business** (search panel → Contribute). That opens a GitHub issue labelled `business-listing` with the listing file ready. No personal names, phones or emails go in it: the issue is public.
2. The business puts its **proof code** on its own website: a file at `https://<domain>/.well-known/everriver.txt` containing the code, or a DNS TXT record `everriver-verify=<code>` on the domain.
3. A maintainer checks it:
   - **The register.** Open the lookup link in the issue (for Australia, the ABN Lookup page) and confirm the name and that it's **active**. ABNs and ACNs must also pass their check digit; the form and validator test it. For charities in Australia, confirm the ACNC page.
   - **The proof code** is live on the domain, and the domain belongs to the business named on the register (its website, not a look-alike).
   - **Reviews** are on verified review sites, and **credentials** link to real registers.
   - Run `npm run check:businesses` locally or let CI run it on the pull request. It fetches the proof file or DNS record. With an `ABR_GUID` (a free key from https://abr.business.gov.au/Tools/WebServices, stored as a repository secret) it also asks the Australian Business Register whether the ABN/ACN is active under that name.
4. Add the file to `data/businesses/<id>.json` by pull request, with `registry.checkedAt` and `verification.checkedAt` set to the day you checked. `npm run validate:data` must pass.

## Paid links

Set `SUB_URL` in `src/lib/business.ts` to a payment link (for example a Stripe Payment Link for A$10 a year). Until then the site says payments open soon. (Both this and the `ABR_GUID` secret are on the owner's to-do list in `docs/ROADMAP.md` → Phase 1, for when the backend is built.) When a business pays, set `plan.linksUntil` to a year from the payment date. When it runs out, its links simply stop showing; nothing is deleted. Charities and not-for-profits get `plan: { "free": true }` (the validator refuses `free` for a plain business).

## "This business is mine"

Every business map has **This business is mine: report it**. It opens a GitHub issue labelled `business-dispute` with a fresh proof code. While a report is open, merge no edits to that listing. Whoever proves control of the business's real website **and** matches the register keeps the listing. If a listing turns out to be fake, mark the issue and replace the file's contents with the real business's verified listing. Don't silently delete it: the pull request history keeps the record.

## Other countries

Registers with format checks: Australia (ABN, ACN), New Zealand (NZBN), United Kingdom (Companies House number), Canada (Business Number), United States (EIN). To add a country, add its register to `REGISTRIES` and `COUNTRIES` in `scripts/lib/businessRules.mjs` with a test in `src/lib/business.test.ts`.

## Later, with the backend

Email checks to an address on the business's own domain, payments that set `linksUntil` automatically, businesses editing their own river after signing in, and status checks that re-run on a schedule.
