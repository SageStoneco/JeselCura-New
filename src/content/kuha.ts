/**
 * Kuha is a product Jesel founded and built, not a client engagement, so it
 * does not fit the anonymized CaseStudy shape in case-studies.ts. It gets its
 * own page at /case-studies/kuha and its own card on the index and homepage.
 *
 * Anything marked TODO is waiting on real figures or confirmed details from
 * Jesel. Do not fill these with estimates.
 */

export type KuhaScreenshot = {
  /** Path under public/. The page renders a placeholder slot until the file exists. */
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type KuhaResult = {
  label: string;
  /** null until a real number is supplied. Tiles with no value are not rendered. */
  value: string | null;
  story: string;
};

export const kuha = {
  slug: "kuha",
  path: "/case-studies/kuha",
  url: "https://www.kuha.app",
  name: "Kuha",
  category: "Founder project",
  title: "Kuha: QR Photo Sharing for Filipino Events",
  metadataTitle: "Kuha Case Study: QR Event Photo Sharing | Jesel Cura",
  metadataDescription:
    "How I founded and built Kuha: event guests scan a QR code to share photos and video messages in a private album. No app, no signup.",
  summary:
    "A Philippine-built platform where event guests scan a QR code to upload photos and video messages to a private album, with no app download or signup.",
  cardSummary:
    "I founded, built, and marketed a QR photo sharing platform for Filipino weddings, debuts, and binyag. One code per event, no app or signup for guests.",
  facts: [
    { label: "Role", value: "Founder, product, full-stack development, marketing" },
    { label: "Built for", value: "Weddings, debuts, baptismals, reunions, corporate events" },
    { label: "Pricing", value: "Free tier, then ₱499 to ₱1,999 per album" },
    // TODO(jesel): confirm the full stack before publishing (hosting, database, storage, auth, payments).
    { label: "Stack", value: "Next.js, Firebase, custom MCP server" },
  ],
  problem: [
    "At a Filipino wedding, debut, or binyag, a hundred guests take photos on a hundred phones. The best candid shots of the night end up scattered across personal camera rolls and a dozen group chats.",
    "What does get shared arrives compressed by messaging apps, weeks late, or never. The couple or the family ends up with the official photographer's set and very little of what their guests actually saw.",
  ],
  solution: {
    intro:
      "Kuha gives every event one QR code. Guests scan it at the table, and their photos and video messages go straight into a private album the host owns. No app to install, no account to create, nothing to explain twice.",
    features: [
      { title: "Guest uploads", body: "Photos and 10-second video messages from any phone camera, straight into the event album." },
      { title: "Digital invitations", body: "Invitations with RSVP tracking, so the host sees who is coming without chasing replies." },
      { title: "Seat finder", body: "Guests look up their table on their own phone instead of crowding the seating chart." },
      { title: "Live slideshow", body: "New uploads play on the reception screens while the event is still happening." },
      { title: "Photo challenges", body: "Prompts that get guests shooting the moments the host would otherwise miss." },
    ],
  },
  screenshots: [
    {
      src: "/images/kuha/kuha-guest-upload.webp",
      alt: "Kuha guest upload screen on a phone, showing buttons to add photos or record a 10-second video message to the event album",
      caption: "Guest upload: scan, tap, done.",
      width: 1080,
      height: 1920,
    },
    {
      src: "/images/kuha/kuha-event-album.webp",
      alt: "Kuha private event album showing a grid of guest-uploaded wedding photos and video messages",
      caption: "The private album the host keeps.",
      width: 1080,
      height: 1920,
    },
    {
      src: "/images/kuha/kuha-digital-invitation.webp",
      alt: "Kuha digital invitation on a phone with event details and an RSVP button",
      caption: "Digital invitation with RSVP tracking.",
      width: 1080,
      height: 1920,
    },
    {
      src: "/images/kuha/kuha-live-slideshow.webp",
      alt: "Kuha live slideshow on a reception screen, displaying a newly uploaded guest photo during the event",
      caption: "Live slideshow on the reception screens.",
      width: 1920,
      height: 1080,
    },
  ] satisfies KuhaScreenshot[],
  role: [
    "I own Kuha end to end: I scoped the product, designed the guest flow, wrote the code, and run the marketing.",
    "The constraint I held onto throughout: a guest who has never heard of Kuha should be able to scan the code and upload a photo without installing anything or creating an account.",
  ],
  build: {
    intro:
      "Kuha is a Next.js web app, which is what makes the no-download promise possible: the QR code opens a page, not an app store listing.",
    points: [
      "Next.js web app for guests, hosts, and the live slideshow.",
      "Blog content backed by Firebase.",
      "A custom MCP server I built so I can draft and publish blog posts with AI assistance, straight into the Firebase-backed blog.",
      // TODO(jesel): add or verify other stack details (hosting, media storage and processing, auth, payments, analytics).
    ],
  },
  growth: {
    intro:
      "Building it was half the job. Hosts plan these events months ahead, so the marketing had to reach them while they were still searching and planning.",
    points: [
      "A brand system for Kuha, separate from the product UI.",
      "A 12-week social content calendar to keep Kuha in front of hosts consistently.",
      "An SEO content strategy targeting Filipino event keywords for weddings, debuts, and binyag.",
    ],
  },
  // TODO(jesel): replace each null with a real figure. Tiles stay hidden until they have a value.
  results: [
    { label: "Events hosted", value: null, story: "" },
    { label: "Photos and videos uploaded", value: null, story: "" },
    { label: "Hosts and guests using Kuha", value: null, story: "" },
  ] as KuhaResult[],
} as const;
