/**
 * Single source of truth for all client-facing copy.
 *
 * Every string in this file is taken from the client PDF
 * (reference/DOC-20261125-WA0026.pdf) as extracted in
 * docs/pdf-extracted-content.md. Grammar, casing and punctuation are
 * intentionally preserved, including "Your work don't always happen online.",
 * "before its too late.", "send.Review", and "finalise".
 *
 * Layout instructions found in the PDF ("(Left Panel)", "(Right Panel)",
 * "( the logos will move horizontally)") are represented in layout structure
 * rather than rendered as literal marketing copy.
 */

export const brand = {
  name: "Futurehuman",
  wordmark: "Futurehuman",
  headline: "The AI That Remembers and Acts.",
  description:
    "An AI that builds a searchable memory of your work, transforms it into actionable intelligence and takes action on your behalf",
} as const;

export const clientContext = {
  clientName: "Sarah Morgan",
  company: "Meridian Partners",
  profileName: "James Durov",
} as const;

export type NavLinkItem = {
  label: string;
  description?: string;
  href: string;
};

export const navConfig = {
  featuresDropdown: {
    title: "Everything in one place",
    subtitle:
      "An AI that builds a searchable memory of your work, transforms it into actionable intelligence and takes action on your behalf",
    items: [
      {
        label: "How Futurehuman works",
        description: "Context from your screen, apps and conversations",
        href: "#how-futurehuman-works",
      },
      {
        label: "Searchable memory",
        description: "Ask about past meetings, emails and documents",
        href: "#memory",
      },
      {
        label: "Proactive intelligence",
        description: "Pending tasks, deadlines and overlooked commitments",
        href: "#proactive",
      },
      {
        label: "Meeting preparation",
        description: "Walk into every meeting with the full picture",
        href: "#meeting-preparation",
      },
      {
        label: "Meeting notes",
        description: "Notes write themselves while you focus",
        href: "#meeting-notes",
      },
      {
        label: "Follow-ups",
        description: "Extracts and drafts follow-ups ready to approve",
        href: "#follow-ups",
      },
      {
        label: "Routines",
        description: "Scheduled updates and priority inbox briefings",
        href: "#routines",
      },
      {
        label: "FUTUREHUMAN SMARTBAND",
        description: "Extend your AI beyond the screen",
        href: "#smartband",
      },
    ] as readonly NavLinkItem[],
  },
  topLinks: [
    { label: "Smartband", href: "#smartband" },
    { label: "Meeting prep", href: "#meeting-preparation" },
    { label: "Notes", href: "#meeting-notes" },
    { label: "Follow-ups", href: "#follow-ups" },
    { label: "Routines", href: "#routines" },
  ] as readonly NavLinkItem[],
} as const;

export const heroWindowSidebar = {
  appItems: [
    "New",
    "Home",
    "Meetings",
    "Routines",
    "Library",
    "Search",
    "More",
  ],
  projects: ["Sterling & Co.", "Westbridge Group", "Crestview Holdings"],
  routines: ["Morning Brief", "End of Day Summary"],
  chats: ["Sarah before Thursday", "Westbridge Group renewal"],
  profileName: "James Durov",
} as const;

export const meetings = {
  participant: "Sarah Morgan +1",
  title: "Call with Meridian Partners",
  when: "Today · 2:00 PM",
  liveTime: "Taking notes · 12:04",
  transcript: [
    {
      speaker: "Sarah",
      text: "The revised proposal looks good. We're happy to approve the $45 monthly plan.",
      tone: "red",
    },
    {
      speaker: "James",
      text: "Could you share the final presentation by Thursday? We need time to review it.",
      tone: "green",
    },
    {
      speaker: "You",
      text: "Sure, I'll update the delivery schedule and send it over tomorrow.",
      tone: "ink",
    },
    {
      speaker: "You",
      text: "I'll also coordinate with Alex on the campaign assets.",
      tone: "ink",
    },
  ],
  analyzing: "Analyzing image…",
  summary: [
    "Sarah agreed to the $45 monthly plan for the pilot, which will begin at two sites in December.",
    "Sarah requested the revised presentation with the updated rollout dates by Thursday.",
    "The campaign assets are being finalized, and Alex will coordinate with the team.",
  ],
  actionItems: [
    "James: Send Sarah the revised proposal by Thursday.",
    "James: Schedule the pricing review for next week.",
    "Sarah: Update the delivery schedule and share it tomorrow.",
    "Sarah: Coordinate with Alex on the campaign assets.",
  ],
  gmail: "Notes: Call with Meridian Partners",
} as const;

export const chat = {
  projects: ["Sterling & Co.", "Westbridge Group", "Crestview Holdings"],
  chats: ["Sarah before Thursday", "Westbridge Group renewal"],
  exchanges: [
    {
      question: "What did I promise Alex after yesterday's product meeting?",
      answer:
        "You promised to share the revised prototype by Friday. Alex also asked you to revisit the onboarding flow before the next review.",
    },
    {
      question: "What's still pending from my side?",
      answer:
        "The prototype is still pending, and you haven't followed up with the investor you spoke to on Monday. Your next meeting with Alex is tomorrow.",
    },
  ],
} as const;

export const routinesHero = {
  goodMorning: "Good morning",
  title: "Morning Brief",
  cadence: "Weekdays · 8:00 AM",
  checklist: [
    "Reviewed today's calendar and upcoming meetings",
    "Identified priority emails and pending responses",
    "Summarized yesterday's progress",
    "Tracked the latest updates from Meridian Partners",
  ],
  secondTitle: "Morning Brief",
  secondCadence: "Tuesday · 8:00 AM",
  priorities: [
    "Sarah is waiting for your feedback on the updated partnership proposal.",
    "Alex has completed the initial testing and flagged two issues that need your review.",
    "Meridian Partners has shared an updated rollout timeline. Review the changes before today's strategy discussion.",
  ],
  priority:
    "Today's priority: Finalize the partnership proposal and align the rollout timeline.",
  nextRun: "Next run tomorrow, 8:00 AM",
} as const;

export const trustedBy = {
  label: "Trusted by people at global organizations",
  logos: [
    "Uber",
    "Morgan Stanley",
    "Harvard",
    "Amazon",
    "Nestlé",
    "Mercedes Benz",
    "Walmart",
    "Netflix",
  ],
} as const;

export const smartband = {
  eyebrow: "FUTUREHUMAN SMARTBAND",
  heading: "Extend your AI beyond the screen.",
  subheading: "Your work don't always happen online.",
  body: "Futurehuman Smartband brings your physical world into your AI's memory — capturing in-person conversations and meetings, and connecting them with the context of your digital life.",
  tagline:
    "One continuous understanding of your world. Across every interaction.",
  cta: "Discover the Smartband",
  signals: ["In-person conversations", "Meetings", "Digital context"],
} as const;

export const howItWorks = {
  eyebrow: "How Futurehuman works",
  heading: "How Futurehuman works",
  body: "Futurehuman brings together context from your screen, apps and conversations, understanding what you're working on without requiring you to explain a thing.",
  query: "What's the latest on our Meridian Partners engagement?",
  account: "Meridian Partners",
  cardTitle: "Engagement Overview",
  points: [
    "The revised partnership proposal is awaiting final financial projections.",
    "Daniel requested updated market analysis before the next review.",
    "The final presentation needs to be shared with Meridian Partners by Thursday, 3 PM.",
  ],
  sources: ["Your Screen", "Apps", "Conversations"],
} as const;

export const memory = {
  eyebrow: "Searchable memory",
  heading: "Futurehuman remembers so you don't have to",
  queryLabel: "User query",
  query: "When did Daniel last discuss the Meridian Partners proposal?",
  searchLabel: "Futurehuman searches your context",
  steps: [
    "Retrieved relevant meeting discussions",
    "Found related email conversations",
    "Connected notes and project documents",
  ],
  responseLabel: "Futurehuman's response",
  response: [
    "During your meeting with Daniel on November 18, you discussed revising the Meridian Partners proposal. He specifically requested updated financial projections and a revised market outlook before the next review.",
    "You shared the initial projections two days later, but the revised market outlook is still pending.",
  ],
  sourceTypes: [
    "Meeting discussions",
    "Email conversations",
    "Notes & documents",
  ],
  inputPlaceholder: "Ask Futurehuman",
} as const;

export const proactive = {
  eyebrow: "Proactive intelligence",
  heading:
    "Important things shouldn't have to wait for your attention before its too late.",
  body: "Futurehuman continuously understands what's happening across your work and proactively brings important updates, pending tasks, approaching deadlines and overlooked commitments to your attention, right when they matter.",
  alerts: [
    {
      text: "Meridian Partners hasn't responded to your revised proposal. Your last email was sent four days ago, and the next review is approaching.",
      kind: "Mail",
    },
    {
      text: "You promised Daniel the updated financial projections before Thursday's meeting. The latest version is still missing.",
      kind: "Clock",
    },
    {
      text: "Meridian Partners has replied to the pricing discussion. Their latest email introduces a revised budget expectation that wasn't part of your original agreement.",
      kind: "Mail",
    },
    {
      text: "You have two meetings scheduled at the same time tomorrow, including the Meridian Partners review.",
      kind: "Calendar",
    },
  ],
  stat: "93%",
  statCaption:
    "of users surveyed reported less anxiety about forgetting details or missing critical follow-ups.",
} as const;

export const meetingPrep = {
  eyebrow: "Meeting preparation",
  heading: "Walk into every meeting with the full picture.",
  body: "Before your next meeting, Futurehuman brings together relevant conversations, emails, documents and previous decisions, so you know exactly where things stand and what needs to be discussed.",
  link: "How meeting preparation works",
  title: "Quarterly strategy review with Crestview Holdings",
  when: "Today · 2:00 PM · In 30 min",
  tabs: ["Your Notes", "Meeting Prep"],
  ready: "Meeting brief ready",
  details: [
    {
      label: "Meeting",
      value: "Quarterly strategy review with Crestview Holdings",
    },
    { label: "When", value: "Today, 2:00 PM" },
    { label: "Format", value: "Video call" },
  ],
  contextLabel: "Relevant previous context",
  context: [
    "Last week, Crestview Holdings requested a revised investment proposal.",
    "During your previous discussion, James highlighted concerns around projected returns.",
    "The updated financial model was shared with their team on Tuesday.",
  ],
  openLabel: "Still open",
  open: [
    "Crestview Holdings is yet to confirm the revised investment terms.",
    "The updated revenue projections are awaiting internal approval.",
    "Final agreement on the partnership structure is still pending.",
  ],
  footnote:
    "I reviewed your gmail, project documents and previous meeting with James to prepare this briefing.",
} as const;

export const meetingNotes = {
  eyebrow: "Automatic meeting notes",
  heading: "Your notes write themselves while you focus on the conversation.",
  body: "Futurehuman captures meeting discussions, identifies key decisions and turns conversations into structured notes and actionable next steps — automatically.",
  title: "Quarterly Strategy Review with Crestview Holdings",
  when: "Today · 2:00 PM",
  tabs: ["Your Notes", "Summary", "Transcript"],
  transcript: [
    {
      speaker: "James (Crestview Holdings)",
      text: "The revised financial projections look good. We'd like to understand how the five-year growth forecast affects the expected returns.",
      tone: "green",
    },
    {
      speaker: "You",
      text: "I'll share the updated forecast along with a breakdown of the projected returns by Friday.",
      tone: "ink",
    },
    {
      speaker: "James",
      text: "That works. We should also finalise the investment structure before moving ahead.",
      tone: "green",
    },
    {
      speaker: "You",
      text: "Agreed. I'll coordinate with our legal team and get back to you.",
      tone: "ink",
    },
  ],
  summaryLabel: "Executive Summary",
  summary:
    "Crestview Holdings is reviewing the proposed investment partnership. The financial model has been shared, but the five-year growth forecast and investment structure still need to be finalised.",
  decisionsLabel: "Key Decisions",
  decisions: [
    "Updated five-year growth projections to be shared by Friday.",
    "Investment structure to be reviewed with the legal team.",
    "Both parties agreed to move towards finalising the partnership terms.",
  ],
  actionsLabel: "Action Items",
  actions: [
    "You: Share the revised growth forecast by Friday.",
    "You: Coordinate with the legal team on investment terms.",
    "James: Review the updated projections once received.",
  ],
} as const;

export const followUps = {
  eyebrow: "Follow-ups",
  heading: "Futurehuman extracts & drafts your follow-ups",
  body: "It extracts follow-ups from your calls and conversations which are ready to send.Review and approve before sending",
  meeting: "Call with Meridian Partners",
  task: "Send Sarah Morgan the revised partnership details",
  toLabel: "To",
  to: "Sarah Morgan",
  subjectLabel: "Subject",
  subject: "Meridian Partnership — Follow-up & Next Steps",
  bodyParagraphs: [
    "Hi Sarah,",
    "Thank you for the productive discussion today.",
    "As discussed, I'm sharing the revised financial projections and the updated five-year growth forecast for your review.",
    "I've also outlined the proposed investment structure for consideration. Once you've had a chance to review everything, we can arrange a follow-up discussion to finalise the remaining terms.",
    "Would Thursday at 11:00 AM work for you?",
    "Best,",
    "James",
  ],
  review: "Review and approve",
} as const;

export const routines = {
  eyebrow: "Routines",
  heading: "Set up routines once. Stay informed automatically.",
  body: "Tell Futurehuman what to monitor and when. Get scheduled updates and reports, even when your computer is off.",
  promptLabel: "PROMPT",
  prompt:
    "Every weekday at 8:30 AM, review my inbox, flag important emails and draft replies.",
  workflowsLabel: "SCHEDULED WORKFLOWS",
  workflows: [
    { name: "Morning Brief", time: "7:00 AM", tone: "moss" },
    { name: "Priority Inbox", time: "8:30 AM", tone: "clay" },
    { name: "End of Day Summary", time: "6:00 PM", tone: "ink" },
  ],
  inboxLabel: "PRIORITY INBOX",
  inboxTime: "8:30 AM",
  inboxBody: "Four emails need your attention today. Draft replies are ready.",
  needsLabel: "Needs your attention",
  emails: [
    {
      name: "Sarah Morgan",
      meta: "Crestview Holdings: Revised investment proposal needed before Thursday.",
    },
    { name: "James Wilson", meta: "Awaiting meeting confirmation." },
    { name: "Michael Chen", meta: "Financial projections pending approval." },
    {
      name: "Olivia Bennett",
      meta: "Raised concerns about the implementation timeline.",
    },
  ],
  canWait: "Can wait: Seven newsletters and routine notifications.",
} as const;

export const footer = {
  tagline: "The AI That Remembers and Acts.",
  description:
    "An AI that builds a searchable memory of your work, transforms it into actionable intelligence and takes action on your behalf",
} as const;
