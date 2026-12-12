# Reference Analysis: Littlebird.ai

## Inspection Date
Fri Dec 04 2026

## Purpose
This document records the Littlebird.ai reference structure only. FutureHuman replacement wording is documented separately in `docs/futurehuman-content-map.md` and the complete client PDF text is in `docs/pdf-extracted-content.md`.

The client PDF was successfully read locally with Python `pypdf`; all six pages were extracted.

---

## 1. Page Structure & Navigation

### Top Navigation Bar
- **Style**: Fixed position (`position: fixed !important; top: 0`), full-width, `max-width: 1408px`, centered with `margin: 0 auto`
- **Z-index**: 1000
- **Blurred background**: `.nav-blur` with two decorative elements (`i.c`, `i.a`)
- **Dark mode logic**: Scroll-based toggle (`lb-dark` class) - turns dark when user scrolls past 48px, light above
- **Ink color logic**: Per-item light/dark coloring based on background behind each nav item
- **Transition**: `color .2s ease, background-color .2s ease, filter .2s ease` on nav items

### Logo
- SVG image: `https://cdn.prod.website-files.com/694043d273dceabab479f631/69417ad6a3dc4c17a9b50370_logo.svg`
- Alt: "Littlebird"
- Class: `nav_logo`

### Nav Links (Desktop)
- **Features** (dropdown mega menu): Contains sub-items Chat, Feed, Meeting Notes, Routines, Hover, MCP, Integrations, Mobile
- **Use Cases** (dropdown mega menu): Sub-items - Business Leadership, Creative Professionals, Technical & Product, Health Professionals, Client-facing Professionals, Knowledge & Education, Personal Life & Productivity, Healthcare Teams
- **Teams** (simple link)
- **Enterprise** (simple link)
- **Pricing** (simple link)
- **Log in** (button, nav-login link)

### Nav CTA Buttons
- **Download Littlebird**: Mac (hidden on home), Windows (visible), iOS (hidden on home), Android (hidden on home)
- **Try it now** (web app): `https://app.littlebird.ai/login?style=m&campaign=try-it-now-v3-nav`
  - Shows "Try it now" with littlebird-hub icon
  - Distinct from download buttons on home page

### Mobile Navigation
- Hamburger menu (`nav_burger` with 3 bars)
- Mobile drawer (`nav_mobile`) with full nav links organized by category
- Mobile CTA links for Plans, Features, etc.

### Nav Interactions
- **Scroll-based dark/light toggle**: When user scrolls past 48px, nav turns dark (`lb-dark`); above 48px, light (`lb-ink-light`)
- **Collapsed state**: Below 992px, nav_links hide, burger and side-right toggle show
- **Menu button**: Shows when full row doesn't fit (translation, larger text)
- **CTA ink coloring**: Turns light (`lb-ink-light`) over dark backgrounds, dark over light backgrounds
- **Nav blur gradient**: Dynamic gradient based on page background behind nav

---

## 2. Hero / Above-the-Fold Section

### Heading
- **Text**: "The AI that understands your work and follows through"
- Typography: large headline, light text on dark hero background

### Subheading
- **Text**: "Littlebird learns your work from your screen, meetings and apps, then prepares your next steps, so you never drop the ball"

### Primary CTA
- **Text**: "Try it now"

### Secondary CTAs / Social Proof
- "Rated 4.3 out of 5 on the App Store"
- "Littlebird, #1 Product of the Day on Product Hunt"
- "See what's new"

### App Store Links
- App Store
- Google Play

---

## 3. How Littlebird Understands Your Work

- **Heading**: "How Littlebird understands your work"
- **Description**: "Littlebird's context engine searches your screen, meetings and apps for what matters, so you don't have to explain the backstory"
- **Example query**: "Where does the Birdseed renewal stand?"
- **Where Littlebird looks**: Your screen, Your meetings, Gmail, Slack
- **Integrations shown**: iMessage, WhatsApp, Gmail, Google Calendar, Google Drive, Google Docs, Outlook, Slack, Notion, Linear, 100+ more
- **Context card example**: "Birdseed Brands" with statements about a renewal, pricing deck, slide 4, Friday, and Thursday's 2pm.
- **Task card example**: "Littlebird auto-detected a task", "Draft ready to send", "Why this card: Dana wants the revised deck before Friday"

---

## 4. Littlebird Remembers So You Don't Have To

- **Heading**: "Littlebird remembers so you don't have to"
- **Description**: "Ask about any call, email or doc, and Littlebird answers from what you worked on, heard and read"
- **Example chat query**: "When did Riley ask to move the renewal?"
- **Searching steps**: "Searched through your meetings", "Searched your emails", "Looked through your context"
- **Example answer**: "On last month's renewal call, Riley asked to move the renewal to January. Casey sent Riley the usage report on Monday, and the renewal quote is still open."
- **UI text**: "Sources", "Ask Littlebird", "Mode"

---

## 5. What People Say About Littlebird

- Testimonial: Michelle Dailey, VP Marketing, Checksum
- Testimonial: Scott Belsky, Investor in Littlebird
- Testimonial: Gokul Rajaram, Investor in Littlebird
- **Stat**: "80% of the subscribers we surveyed said Littlebird reduced their anxiety about forgetting details or dropping the ball."
- **Stat caption**: "In a survey of Littlebird users"
- CTA: "Try it now"

---

## 6. Littlebird on Your Phone

- **Heading**: "Littlebird on your phone"
- **Description**: "Ask in the iPhone and Android apps, or text Littlebird in iMessage or WhatsApp BETA"
- App Store and Google Play links
- Mobile mockup shows Morning Brief routine and daily 7:00 AM behavior.

---

## 7. Walk Into Every Call Prepared

- **Heading**: "Walk into every call prepared"
- **Description**: "Before your call, Littlebird briefs you from your email, docs and past meetings, so you know what was said and what is still open"
- CTA links: "How meeting notes work", "Try it now"
- Mockup: "Renewal call with Perch & Partners", "Today · 11:00 AM · in 30 min"
- UI labels: "Your Notes", "Summary", "Transcript", "Prep for meeting", "Prep ready", "Meeting:", "When:", "Format:", "Most relevant prior context", "Still open"

---

## 8. Notes Write Themselves While You Talk

- **Heading**: "Notes write themselves while you talk"
- **Description**: "Littlebird takes notes on your calls without a bot joining, then sums up the decisions and next steps"
- Mockup: "Renewal call with Perch & Partners"
- UI labels: "Your Notes", "Summary", "Transcript", "Executive Summary", "Action Items"
- Participants: Riley Parker, You, Casey

---

## 9. Follow-ups Written for You

- **Heading**: "Follow-ups written for you"
- **Description**: "Ask Littlebird for the follow-ups from your call, and it drafts each one. Nothing is sent until you say so"
- Mockup: "Call with Birdseed Brands"
- Draft email UI: To, Subject, body, dismiss/send controls
- Note: "Littlebird never sends email on its own"

---

## 10. Next Steps Wait for You in the Feed

- **Heading**: "Next steps wait for you in the feed"
- **Description**: "Littlebird understands your work, so each draft is ready when you are. Nothing goes out without your approval"
- CTA: "See how the feed works"
- Mockup: Home feed sorted by project

---

## 11. Set Up a Routine in One Sentence

- **Heading**: "Set up a routine in one sentence"
- **Description**: "Tell Littlebird what to check and when. Reports arrive even with your laptop closed"
- Example prompt: "Every weekday at 8:30 AM, bring me the emails that need a reply, draft each reply in Gmail, and tell me what can wait"
- Routines shown: Morning Brief, End of Day Wrap-Up, Inbox check
- UI text: "Needs a reply", "Can wait:"

---

## 12. Your Memory Stays Yours

- **Heading**: "Your memory stays yours"
- **Description**: "You decide what Littlebird sees, keeps and forgets"
- Privacy items about screen visibility, AWS encryption in the United States, SOC 2 Type II compliance, admin/teammate access, pausing and excluding apps
- Badges: SOC 2, GDPR, HIPAA
- Links: "How Littlebird handles your data", "Request the SOC 2 Type II report"

---

## 13. Start for Free (Plans)

- **Heading**: "Start for free"
- **Description**: "Basic is free for as long as you like, and Plus adds unlimited meeting notes, more usage and Littlebird MCP"
- Billing period: Annual / Monthly
- Basic: "$0", "Free for as long as you like"
- Plus: "$17/mo", "Billed annually ($204 up front)", "14-day free trial"
- Links: "Try it now", "Unlock Plus", "See Team plans", "Compare all plans"

---

## 14. Questions Before You Start

Accordion questions observed:
1. "What does Littlebird see on my screen?"
2. "Is Littlebird free, and do I need a card?"
3. "Where is my data stored?"
4. "Can I keep an app out?"
5. "Does a bot join my meetings?"
6. "How is Littlebird different from an AI chat app?"
7. "Can my team see my notes?"

---

## 15. Try Littlebird on Your Next Call

- **Heading**: "Try Littlebird on your next call"
- **Description**: "Add the Mac or Windows app, and your next call ends with notes and action items already written"
- CTA: "Try it now"
- Note: "Start free in your browser, then add the Mac or Windows app before your next call."

---

## 16. Footer / Global Navigation

Footer links observed include Product, Resources, Company, Privacy, comparison pages, and social links: X, Instagram, LinkedIn, YouTube, Discord. Legal links include Terms and conditions and Privacy policy.

---

## 17. Visual Design & Typography

- Nav light background: `rgba(255, 253, 245, .6)`
- Nav dark background: `rgba(42, 43, 34, .72)`
- Nav light ink: `rgba(255, 253, 245, .84)`
- Dark ink: `#1b1c14`
- Transition: `color .2s ease, background-color .2s ease, filter .2s ease`
- Backdrop blur: `blur(6px)` in dark/scrolled state
- Max width: `1408px`
- Logo filter for light ink state: `brightness(0) invert(1)`

Font-family, exact font sizes, and line heights were not extracted from the browser inspection.

---

## 18. Animations & Interactions

- Scroll-triggered nav dark/light toggle
- Scroll-triggered ink color recalculation
- Blur gradient fade based on scroll position
- Nav collapse/expand below 992px
- Burger menu open/close
- Dropdown mega menus
- CTA hover states
- Image lazy loading
- Font-loading mutation observer / fallback interval

Exact animation keyframes and timings were not captured from Littlebird.ai.

---

## 19. Product Mockups & Visual Assets

Littlebird assets observed by role:
- Logo SVG
- App store badges
- Product Hunt badge
- Meeting note mockup
- Chat interface mockup
- Routines page mockup
- Mobile app mockup
- Feed/Home mockup
- Gmail card
- SOC 2 / GDPR / HIPAA badges
- Integration logos

---

## 20. PDF Status and Unresolved Reference Items

The client PDF has now been successfully extracted with `pypdf`; see `docs/pdf-extracted-content.md` for the full six-page specification.

Unresolved from Littlebird reference inspection only:
- Exact computed typography values for all text
- Exact hero mockup gradient/background image styling
- Exact animation keyframes and timings
- A/B variants such as CTA test 521431
- Any hidden overlays, cookie banners, or state-dependent UI not present during inspection
- Exact footer column ordering at all breakpoints

Unresolved from client PDF text extraction:
- The PDF describes motion graphics and images but the visual assets themselves are not extractable as text.
- "Analyzing image…Check in littlebird.ai website", "As it is", and "Image" are textual references to visuals that must be checked against the Littlebird reference or supplied as assets.
- Pricing plans, FAQ answers, footer links, privacy/legal copy, and team plan copy are not provided in the PDF. They must not be invented.

---