# Research and assumptions

## Method and limits

Inspection date: **2026-12-03**. Official pages were opened through HTTP retrieval and their returned content checked. Brand CSS was retrieved from a stylesheet linked by the official homepage and inspected directly. No research is fetched at application runtime.

The intended discussion context is Kathryn Moncur. No partner feedback, confirmed ownership, agreed pain points, or implementation permissions were provided. Outreach wording is not independent evidence.

Responsible Growth, client relationships, technology investment, and risk discipline were supplied research themes. Only the narrowly verified client/risk/operational-excellence context below is used in the research interface. No theme establishes a workflow gap. Individual claims about Erica, employee assistance, EricaAssist, or coding support require verification; none is presented as a deployment fact. Existing governance, finance, servicing, and automation tools may already cover these checks. **Workflow relevance is unconfirmed.**

The original concepts are truncated:

1. AI-release evidence readiness is explicitly supported.
2. Financial-close variance support is explicitly named, with limited detail; this demo uses a modest, synthetic reconciliation.
3. The third concept stops at "Servicing documen...". **Servicing document completeness** is a provisional interpretation, not recovered original wording. The scope is only a fictional organization-contact update. No identity verification, compliance determination, or account update is implied.

All requirements and rules are illustrative, not Bank of America policies. No production system, data, integration, savings estimate, approval, or endorsement is represented.

## Brand inspection

Official source opened: https://www.bankofamerica.com/

Access date: 2026-12-03. The HTML title identified the official banking homepage. Its linked stylesheet was retrieved and searched for color declarations:

https://www2.bac-assets.com//homepage/spa-assets/css/styles-a05be1f0fca714df2f12.m.css

Access date: 2026-12-03. Evidence observed: `.spa-content--1b` includes `color:#e31837 !important`; `.spa-header--2` includes `color:#012169 !important`. The response also contained white `#fff` and numerous other palette values. No formal brand guide was found or asserted. Site filenames/content may change.

| Demo token | Hex | Status and use |
| --- | --- | --- |
| brand-primary | #E31837 | Exact observed official site CSS token; not a verified brand specification. Reserved accent, not small text on light surfaces. |
| brand-secondary | #012169 | Exact observed official site CSS token; not a verified brand specification. Active tabs, primary button, selected evidence, progress. |
| surface | #FFFFFF | Exact white also present as #fff in official CSS; use as a surface is a demo design choice. |
| canvas | #F5F6F8 | Assumed demo neutral; not independently verified as a brand color. |
| ink | #202733 | Assumed demo neutral. |
| muted | #5B6472 | Assumed demo neutral. |
| border | #DDE1E7 | Assumed demo neutral, not used as the sole interaction/status signal. |

These values coincide with the supplied provisional palette, but only the specifically observed tokens above are confirmed as site CSS values. No approximate hex values are represented as exact brand specifications. The design omits the official masthead, flagscape, and external font files.

Contrast is checked independently with axe in browser tests. Navy/white is used for the primary button; small exception text uses darker #9B1931 rather than relying on #E31837 against white. Selected states have words and borders; findings have status text/icons. Focus uses #0053C2. Reduced-motion media settings remove transitions.

## Reference register

URLs below retain all supplied query strings and fragments. Titles are **supplied metadata**, not independently verified bibliographic titles. Publication dates remain **not established** for all records; dates appearing in titles/paths are not silently promoted to established publication dates. Access dates are recorded only for inspected records. The same structured register is in `src/data/research.ts`, kept separate from synthetic evidence.

### 1. 2025 annual report / CEO letter

https://www.sec.gov/Archives/edgar/data/70858/000007085826000209/bofaannualreport2025.pdf?utm_source=openai#page=5

Status: **Supplied; not independently verified.** Publication date not established; not inspected. No verified claim.

### 2. Delivering Responsible Growth

https://about.bankofamerica.com/en/our-company/responsible-growth?bcen=8a6b&utm_source=openai

Status: **Verified context.** Accessed 2026-12-03; publication date not established. Returned content describes customer-focused strategy, deepening client relationships, managing risk as foundational, and operational excellence. This is corporate context, not evidence of a workflow gap.

### 3. Company overview

https://about.bankofamerica.com/en/our-company?utm_source=openai

Status: **Verified context.** Accessed 2026-12-03; publication date not established. Returned "Our company" content lists client focus and growth within the risk framework among Responsible Growth tenets. No workflow or implementation claims are inferred.

### 4. SEC filing; supplied title “www.sec.gov”

https://www.sec.gov/Archives/edgar/data/70858/000119312526141780/d43888ddefa14a.htm?utm_source=openai

Status: **Supplied; not independently verified.** Publication date not established; not inspected. No verified claim.

### 5. 2025 Form 10-K; supplied filing date February 25, 2026

https://investor.bankofamerica.com/regulatory-and-other-filings/select-sec-filings/content/0000070858-26-000157/bac-20251231.htm?utm_source=openai

Status: **Supplied; not independently verified.** Filing/publication date not established independently; not inspected. No verified claim.

### 6. Quarterly earnings

https://investor.bankofamerica.com/quarterly-earnings?utm_source=openai

Status: **Supplied; not independently verified.** Publication date not established; not inspected. No verified claim.

### 7. October 14, 2026 8-K PDF

https://investor.bankofamerica.com/regulatory-and-other-filings/select-sec-filings/content/0000070858-26-000481/0000070858-26-000481.pdf?wcmmode=disabled&utm_source=openai#page=6

Status: **Supplied; not independently verified.** Publication date not established; not inspected. No verified claim.

### 8. Third-quarter 2026 exhibit

https://investor.bankofamerica.com/regulatory-and-other-filings/select-sec-filings/content/0000070858-26-000481/bac09302026ex991.htm?trk=article-ssr-frontend-pulse_little-text-block&utm_source=openai

Status: **Supplied; not independently verified.** Publication date not established; not inspected. No verified claim.

### 9. BancAnalysts Association of Boston 2026 presentation

https://d1io3yog0oux5.cloudfront.net/_18ac6ec8f845146d881f308d7afb385b/bankofamerica/db/780/10635/pdf/2026-1105_BAAB_Presentation_Final_ADA.pdf?utm_source=openai#page=7

Status: **Supplied; not independently verified.** Publication date not established; not inspected. No verified claim.

### 10. July 16, 2025 8-K PDF

https://investor.bankofamerica.com/regulatory-and-other-filings/select-sec-filings/content/0000070858-25-000254/0000070858-25-000254.pdf?utm_source=openai#page=84

Status: **Supplied; not independently verified.** Publication date not established; not inspected. No verified claim.

### 11. Erica interactions announcement, August 2025

https://newsroom.bankofamerica.com/content/newsroom/press-releases/2025/08/a-decade-of-ai-innovation--bofa-s-virtual-assistant-erica-surpas?utm_source=openai

Status: **Inspected; claim unverified.** Accessed 2026-12-03; publication date not established. Retrieval returned a JavaScript newsroom shell titled "Home | Newsroom | Bank of America", not the article text. Merely reaching an official host does not verify the supplied title or claim. URL left unchanged.

### 12. Workforce AI announcement, April 2025

https://newsroom.bankofamerica.com/content/newsroom/press-releases/2025/04/ai-adoption-by-bofa-s-global-workforce-improves-productivity--cl?utm_source=openai

Status: **Inspected; claim unverified.** Accessed 2026-12-03; publication date not established. Retrieval returned a JavaScript newsroom shell, not article content. No employee-assistance, productivity, or coding-support claims were verified. URL left unchanged.

### 13. EricaAssist announcement, July 2026

https://newsroom.bankofamerica.com/content/newsroom/press-releases/2026/07/bank-of-america-enhances-ericaassist-with-generative-ai-to-help-?utm_source=openai

Status: **Supplied; not independently verified.** Publication date not established; not inspected. No verified claim.

### 14. July 14, 2026 8-K PDF

https://investor.bankofamerica.com/regulatory-and-other-filings/select-sec-filings/content/0000070858-26-000353/0000070858-26-000353.pdf?utm_source=openai#page=100

Status: **Supplied; not independently verified.** Publication date not established; not inspected. No verified claim.

### 15. Investor Day 2025 — Enterprise Platforms

https://d1io3yog0oux5.cloudfront.net/_71a96e0e91cfc2ddb1acfd5b41cb264f/bankofamerica/db/968/10413/file_upload/BofAInvestorDay_EnterprisePlatforms_ADA.pdf?utm_source=openai#page=14

Status: **Supplied; not independently verified.** Publication date not established; not inspected. No verified claim.

### 16. Shareholder letter, March 2026

https://newsroom.bankofamerica.com/content/newsroom/stories/2026/03/a-letter-to-shareholders-from-chair-and-ceo-brian-moynihan?utm_source=openai

Status: **Supplied; not independently verified.** Publication date not established; not inspected. No verified claim.

## Temporal validation

The supplied July-November 2026 references are earlier than the stated inspection date, but temporal plausibility alone does not verify publication date, content, or deployment status. They are not used to substantiate current capabilities. No missing metadata has been fabricated, no broken/truncated URLs have been silently repaired, and no outreach draft has been treated as research.
