# Remaining Limitations — FutureHuman Website

Per the client instruction ("Never invent missing client content"), the following Littlebird.ai sections and third-party assets have **no** replacement copy or asset files in `reference/DOC-20261125-WA0026.pdf` and were deliberately omitted or rendered as original SVG/CSS equivalents rather than invented:

1. **Omitted Littlebird Sections (No PDF Copy Supplied)**
   - **Named Testimonials** (Littlebird featured Michelle Dailey, Scott Belsky, Gokul Rajaram — no FutureHuman testimonials provided; the PDF provides only the `93%` stat).
   - **Privacy & Security / Compliance Badges** (SOC 2, GDPR, HIPAA claims and storage location copy — not supplied in PDF).
   - **Pricing & Plans** (`Start for free`, `$0`/`$17` plans, Annual/Monthly toggle, Team plans — not supplied in PDF; the `$45 monthly plan` in the PDF belongs solely to the Meridian Partners meeting transcript/summary).
   - **FAQ Accordion** (`Questions before you start` — no FutureHuman FAQ questions or answers supplied).
   - **Final CTA** (`Try Littlebird on your next call` — no replacement copy supplied).
   - **App Store / Google Play / Product Hunt Social Proof & Legal Footer Links** (Terms, Privacy Policy, external download links — not supplied in PDF).

2. **Assets Created Locally (Not Provided as Files in PDF)**
   - **Futurehuman Logo (`src/components/ui/logo.tsx`)**: Original vector mark created because the PDF references the brand name and logo placement (`"logo of bird will be replaced by futurehuman logo"`) without supplying an SVG/PNG file.
   - **Smartband Product Visual (`src/components/sections/smartband-visual.tsx`)**: Original SVG hardware illustration created because the PDF contains only the text placeholder `"Image"`.
   - **Organization Logos (`src/components/sections/trusted-by.tsx`)**: Black-shade typographic/emblem SVG representations created for the 8 organizations named in the PDF because logo files were not attached.
   - **Scenic Section Backdrops (`src/components/ui/scenic-backdrop.tsx`)**: Original CSS/SVG atmospheric gradients and horizon art created to match Littlebird's framed visual rhythm without copying proprietary Littlebird artwork or random stock photos.

3. **Unverified Client Claims**
   - The `93%` survey statistic (`"of users surveyed reported less anxiety about forgetting details or missing critical follow-ups."`) is reproduced verbatim from the client PDF as a client-provided claim, not independently verified.

4. **Frontend-Only Scope**
   - All demonstrations (Meetings transcript-to-summary transition, Chat/Memory, Routines, Meeting Prep notes, Meeting Notes tabs, Follow-up email draft editing/approval) run deterministically on local static data (`src/content/futurehuman-content.ts`) with no backend, authentication, or email sending.
