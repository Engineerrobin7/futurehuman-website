# Implementation Plan: FutureHuman Website

## Status

**Implemented and verified.** The homepage is built in this repository with the locked stack (Next.js App Router, React, TypeScript, Tailwind CSS, Motion, GSAP/ScrollTrigger, Lucide React).

- `npm run lint` passes.
- `npm run build` passes with static prerendering for `/`.
- `npm run test:e2e` passes 21/21 Playwright tests across desktop (1440x900), tablet (834x1112) and mobile (390x844).
- All client-facing copy lives in `src/content/futurehuman-content.ts` and is traced to the PDF.

See `docs/completion-report.md`, `docs/implemented-sections.md`, `docs/testing-report.md` and `docs/remaining-limitations.md` for the final record. The client PDF was extracted to `docs/pdf-extracted-content.md`; replacement mapping is in `docs/futurehuman-content-map.md`; asset gaps are in `docs/asset-requirements.md`.

## Core Constraints

- Close visual and functional recreation of Littlebird.ai.
- Frontend only: no backend, authentication, database, or real AI integrations.
- Replace Littlebird branding/content with FutureHuman content from the PDF.
- Preserve exact client wording, including unusual grammar and punctuation.
- Do not invent content, statistics, testimonials, features, prices, FAQ answers, footer links, or compliance claims.
- White-smoke background is required. The PDF says to keep the same white-smoke shade as the original/previous image but does not provide a hex/RGB value.

---

## 1. Proposed Project Structure

```text
/futurehuman-website
  /docs
    reference-analysis.md
    futurehuman-content-map.md
    asset-requirements.md
    implementation-plan.md
    pdf-extracted-content.md
  /public
    /assets
      /logos
      /mockups
      /icons
      /fonts
  /src
    /components
      /nav
      /sections
      /ui
    /content
      futurehuman-content.ts
    /styles
    /utils
    App.tsx
    main.tsx
  index.html
  package.json
  vite.config.ts
  tailwind.config.ts
```

Root layout remains Littlebird-like: centered max-width container around `1408px`, fixed nav, long-form marketing page sections, white-smoke base background.

---

## 2. Content Data Model

Create a static TypeScript content module, for example `src/content/futurehuman-content.ts`, containing only text supplied by the PDF.

Recommended content objects:

```ts
export const brand = {
  name: 'Futurehuman',
  headline: 'The AI That Remembers and Acts.',
  description:
    'An AI that builds a searchable memory of your work, transforms it into actionable intelligence and takes action on your behalf',
};

export const clientContext = {
  clientName: 'Sarah Morgan',
  company: 'Meridian Partners',
};
```

Additional content groups:
- `meetingsMotionGraphic`
- `meetingsImage`
- `chatMotionGraphic`
- `routinesMotionGraphic`
- `trustedBy`
- `smartband`
- `howFuturehumanWorks`
- `memoryChat`
- `proactiveFeed`
- `meetingPrep`
- `meetingNotes`
- `followUps`
- `routines`

All strings must be copied exactly from `docs/pdf-extracted-content.md`. Do not normalize grammar.

### Sections with no PDF content
The PDF does not provide replacement text for:
- App Store / Google Play / Product Hunt proof
- CTA labels
- Integration names/logos except the FutureHuman logo replacement instruction
- Pricing/plans/billing
- FAQ accordion questions/answers
- Footer/legal links
- Final CTA
- Named testimonials
- Privacy/security copy

These sections are blocked for content, not implementation guessing. They must be omitted or left visually inert until the client supplies wording/assets.

---

## 3. Component Structure

### A. Fixed Navigation

Reference structure from Littlebird:
- Fixed nav, logo left, feature/use-case dropdowns, links, CTA right, mobile burger.
- Dark/light state changes on scroll.
- Ink color per item based on background behind it.

FutureHuman implementation:
- Keep component structure and interactions.
- Replace logo only if FutureHuman logo asset is supplied.
- Do not invent nav labels from missing PDF content. If labels are needed for layout, use only words supplied in the PDF, such as "How Futurehuman works", "FUTUREHUMAN SMARTBAND", "Morning Brief", "Priority Inbox", "End of Day Summary", "Meeting Notes" only if already present in the PDF/reference context.

Components:
- `NavRoot`
- `NavLogo`
- `NavLinks`
- `NavMegaMenu`
- `NavCTA`
- `NavBurger`
- `NavMobileDrawer`
- `NavBlur`

### B. Hero

Reference structure:
- Large headline, supporting paragraph, CTA, logos/badges, product mockup or motion graphic.

FutureHuman content:
- `Futurehuman`
- `The AI That Remembers and Acts.`
- `An AI that builds a searchable memory of your work, transforms it into actionable intelligence and takes action on your behalf`
- Client context: `Sarah Morgan`, `Meridian Partners`

Components:
- `HeroSection`
- `HeroBrandPanel`
- `HeroMotionGraphic`

Unresolved:
- No CTA label provided in PDF.
- No hero product image asset provided.
- Transition asset/timing unspecified.

### C. Meetings Motion Graphic / Image

Components:
- `MeetingsMotionGraphic`
- `MeetingsAvatarPair`
- `MeetingsTranscript`
- `MeetingsImageSummary`
- `MeetingsActionItems`
- `GmailCard`

Required replacements:
- Red avatar "D" → "S"; green "J" unchanged.
- "Dana Whitfield +1" → "Sarah Morgan +1".
- "Call with Birdseed Brands" → "Call with Meridian Partners".
- Transcript, Executive Summary, Action Items, and Gmail card text exactly as in PDF.
- White-smoke background unchanged.

Animation:
- Use CSS keyframes for image transition if assets are images.
- Use Framer Motion only if timed crossfade plus staggered text reveal is needed.

### D. Chat Motion Graphic

Components:
- `ChatMotionGraphic`
- `ChatProjectList`
- `ChatList`
- `ChatProfileFooter`
- `ChatAnswerPanel`

Required content:
- Two question/answer pairs.
- Projects: Sterling & Co., Westbridge Group, Crestview Holdings.
- Chats: "Sarah before Thursday", "Westbridge Group renewal".
- Bottom-left profile: James Durov.

### E. Routines Motion Graphic

Components:
- `RoutinesMotionGraphic`
- `RoutinesChecklist`
- `RoutinesBrief`
- `RoutinesProfileFooter`

Required content:
- "Good morning"
- "Morning Brief"
- "Weekdays · 8:00 AM"
- Four checkmark lines
- Tuesday 8:00 AM brief lines
- "Today's priority..."
- "Next run tomorrow, 8:00 AM"
- "Jordan Lee → James Durov"
- "7:00 AM → 8:00 AM"
- "Keep everything else unchanged."

### F. Trusted By Logo Row

Components:
- `TrustedBySection`
- `LogoMarquee`

Required text:
- `Trusted by people at global organizations ( the logos will move horizontally)`
- Uber, Morgan Stanley, Harvard, Amazon, Nestlé, Mercedes Benz, Walmart, Netflix
- Black-shade logos.

Animation:
- CSS `@keyframes marquee` is sufficient for horizontal movement.
- Easing/speed not specified; use a conservative slow loop and keep configurable.

### G. Smartband Section

Components:
- `SmartbandSection`
- `SmartbandImage`

Required content:
- `FUTUREHUMAN SMARTBAND`
- `Extend your AI beyond the screen.`
- `Your work don't always happen online.`
- Full Smartband paragraph from PDF.
- `One continuous understanding of your world. Across every interaction.`
- `Discover the Smartband →`

Unresolved:
- Actual image asset missing.
- Does not replace a complete Littlebird section; it is an added PDF section.

### H. How Futurehuman Works

Components:
- `HowItWorksSection`
- `YourScreenVisual`
- `EngagementOverviewCard`

Required content:
- `How Futurehuman works`
- Context description from PDF.
- FutureHuman logo replaces bird logo on left side of "Your Screen".
- User query and Meridian Partners engagement overview from PDF.

### I. Memory Chat Response

Components:
- `MemoryChatSection`
- `ContextSearchPanel`
- `FuturehumanResponsePanel`

Required content:
- User query about Daniel and Meridian Partners proposal.
- Search steps with checkmarks.
- Futurehuman's response paragraph from PDF.
- Right panel: `As it is` means keep reference visual.

### J. Proactive Feed

Components:
- `ProactiveFeedSection`
- `ProactiveAlertList`
- `SurveyStat`

Required content:
- Heading and paragraph from PDF, preserving "before its too late.(Right Panel).."
- Four alert items.
- `93%`
- Stat caption from PDF.

### K. Meeting Prep

Components:
- `MeetingPrepSection`
- `MeetingPrepCard`
- `RelevantContextList`
- `StillOpenList`

Required content:
- Left panel heading and paragraph.
- `How meeting preparation works →`
- Right panel meeting details for Quarterly strategy review with Crestview Holdings.

### L. Meeting Notes

Components:
- `MeetingNotesSection`
- `TranscriptPanel`
- `ExecutiveSummaryPanel`
- `KeyDecisionsPanel`
- `ActionItemsPanel`

Required content:
- Notes heading and paragraph.
- Transcript, Executive Summary, Key Decisions, and Action Items from PDF.

### M. Follow-ups

Components:
- `FollowUpsSection`
- `EmailDraftCard`

Required content:
- Follow-ups heading/description.
- Call with Meridian Partners.
- To/Subject lines.
- Full email body from PDF.

### N. Routines

Components:
- `RoutinesSection`
- `RoutinePromptCard`
- `ScheduledWorkflowsCard`
- `PriorityInboxCard`

Required content:
- All routines text from page 6.

### O. Blocked Littlebird Sections

The following components exist in the Littlebird reference but have no client replacement content, so they are not ready for implementation:
- `PricingSection`
- `FaqAccordion`
- `Footer`
- `MobileAppSection`
- `PrivacySection`
- `FinalCtaSection`

Do not populate these with invented text.

---

## 4. State Management

Minimal local state only:
- `navDark` based on scroll position.
- `navCollapsed` based on viewport width/row fit.
- `mobileMenuOpen`.
- `activeMotionGraphicTab` if recreating Littlebird tab-like transitions.
- Carousel/marquee state only if needed.

No global state, no auth state, no API state, no form submission state.

---

## 5. Styling Approach

Use CSS/Tailwind with shared tokens:

```css
:root {
  --bg-white-smoke: /* sample from reference; PDF gives no hex/RGB */;
  --nav-light: rgba(255, 253, 245, 0.6);
  --nav-dark: rgba(42, 43, 34, 0.72);
  --ink-light: rgba(255, 253, 245, 0.84);
  --ink-dark: #1b1c14;
  --transition-nav: color 0.2s ease, background-color 0.2s ease, filter 0.2s ease;
}
```

Rules:
- White-smoke base for all sections unless a PDF instruction says to keep the original image background exactly.
- For meetings visuals, preserve the background exactly as the reference image.
- Keep Littlebird layout/spacing where possible.
- Use exact PDF text, including line breaks only where they clarify supplied blocks.

---

## 6. Animation Plan: CSS vs Framer Motion

### CSS-first animations

| Animation | Method | Reason |
|---|---|---|
| Fixed nav dark/light scroll state | JS class toggle + CSS transition | Matches Littlebird implementation |
| Nav item ink color changes | CSS `transition: color .2s ease` | Simple hover/state coloring |
| Nav blur fade | CSS gradients + `backdrop-filter` | Matches observed Littlebird pattern |
| Mobile drawer slide | CSS `transform` transition | Simple open/close behavior |
| Dropdown mega menu | CSS max-height/opacity transition | Matches reference interaction |
| Logo row horizontal movement | CSS `@keyframes marquee` | PDF only says logos move horizontally |
| Accordion/collapse if later provided | CSS height/opacity transition | Lightweight |
| CTA hover states | CSS `background-color`, `color`, `filter` transitions | Matches Littlebird |

### Framer Motion where useful

| Animation | Method | Reason |
|---|---|---|
| Motion graphic image transitions | `AnimatePresence` + crossfade | Coordinates multiple images/text states |
| "Analyzing image…" transition state | `motion.div` with delayed visibility | Needs sequenced timing |
| Meeting/chat/routines text reveal | `motion` variants with staggerChildren | Coordinates transcript/action item reveal |
| Hero brand panel entrance | `motion` fade/slide | Optional polished reveal |
| Sections appearing on scroll | `whileInView` fade/slide | Optional; use sparingly to avoid invented feel |

### Decision rule
Use CSS for direct Littlebird-equivalent UI state transitions. Use Framer Motion only for multi-step motion-graphic choreography where timing and sequencing matter.

---

## 7. Accessibility

- Use semantic landmarks: header/nav/main/section/footer when implemented.
- Preserve heading hierarchy from the visual layout.
- Provide alt text that describes the mockup role, not invented content.
- Ensure white-smoke/ink contrast is checked before implementation.
- Keyboard controls for dropdowns and mobile menu.
- Accordion controls require `aria-expanded` if/when content is supplied.
- Marquee logo row should pause on hover/focus and expose readable list semantics.

---

## 8. Performance

- Keep all content static in the bundle; do not fetch at runtime.
- Lazy-load below-the-fold mockup images.
- Compress SVGs and product mockups.
- Use CSS animation for the logo marquee to avoid JS overhead.
- Reserve image dimensions to prevent layout shift.
- Limit Framer Motion usage to motion-graphic sections.

---

## 9. Readiness Checklist

- [x] PDF verified: `reference/DOC-20261125-WA0026.pdf` exists and is readable.
- [x] All six PDF pages read with `pypdf`.
- [x] Complete PDF text extracted to `docs/pdf-extracted-content.md`.
- [x] All client-PDF content placeholders removed from documentation.
- [x] FutureHuman content mapped to Littlebird structure.
- [x] Assets and ambiguities documented.
- [x] White-smoke base set to sampled `#FFFDF5` (`rgb(255, 253, 245)`); exact brand hex still unconfirmed.
- [x] Temporary FutureHuman wordmark/mark created; official logo files still outstanding.
- [x] Smartband visual built as original SVG; official hardware image still outstanding.
- [x] Organization names rendered as typographic/emblem placeholders; official logo files still outstanding.
- [x] "Analyzing image…" state recreated from the PDF wording; exact Littlebird visual still unconfirmed.
- [x] Right-panel "As it is" layout recreated with original editorial framing.
- [x] Littlebird sections without PDF replacement copy omitted (see `docs/remaining-limitations.md`).
- [x] Homepage implementation complete; lint, production build and Playwright suite pass.
- [ ] Client to supply/replace final visual assets and any blocked-section copy before launch.

---

## 10. Unresolved / Ambiguous Items

1. Exact white-smoke hex/RGB value is not provided.
2. Motion graphic transition timings are not provided.
3. "Analyzing image…Check in littlebird.ai website" requires reference verification.
4. "RIGHT PANEL / As it is" requires visual confirmation.
5. "Image" under Smartband is a placeholder in the PDF; no asset attached.
6. Organization logos are named but files are not provided.
7. The extracted `` glyph likely represents a checkbox/bullet; exact visual is unresolved.
8. Pricing, FAQ, footer, privacy, final CTA, app-store proof, and named testimonials have no replacement content in the PDF.
9. Exact fonts, sizes, spacing, and colors are not specified in the PDF; Littlebird reference should guide them where not contradicted by the PDF.