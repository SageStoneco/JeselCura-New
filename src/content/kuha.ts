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

export type KuhaTestimonial = {
  quote: string;
  author: string;
  /** Set for Taglish quotes so screen readers switch pronunciation. */
  lang?: string;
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
  logo: { src: "/images/kuha/kuha-logo.webp", alt: "Kuha logo", width: 400, height: 400 },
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
  // Real captures from the Kuha demo albums on kuha.app.
  screenshots: [
    {
      src: "/images/kuha/kuha-demo-live-slideshow.webp",
      alt: "Kuha live slideshow on a reception screen, showing a guest photo, guest well-wishes, and a Scan to join QR code",
      caption: "Live slideshow with guest wishes and a scan-to-join QR code.",
      width: 1920,
      height: 1080,
    },
    {
      src: "/images/kuha/kuha-demo-guest-welcome.webp",
      alt: "Kuha guest welcome screen on a phone for a demo wedding album, with an optional name field, a Start Sharing button, and a Find Your Seat button",
      caption: "Guest entry: no account needed, plus a seat finder.",
      width: 1080,
      height: 1920,
    },
    {
      src: "/images/kuha/kuha-demo-album-upload.webp",
      alt: "Kuha album home on a phone with an Add Photos card for guest uploads and a Gallery card that opens the live album",
      caption: "Album home: add photos or open the live gallery.",
      width: 1080,
      height: 1920,
    },
    {
      src: "/images/kuha/kuha-demo-live-gallery.webp",
      alt: "Kuha live gallery on a phone showing guest-uploaded wedding photos, each credited to the guest, with like and download buttons",
      caption: "Live gallery: every guest upload in one place.",
      width: 1080,
      height: 1920,
    },
    {
      src: "/images/kuha/kuha-demo-invitation-cover.webp",
      alt: "Kuha digital invitation cover on a phone with the event name, a black-and-white couple photo, the date, hashtag, and venue",
      caption: "Digital invitation cover.",
      width: 1080,
      height: 1920,
    },
    {
      src: "/images/kuha/kuha-demo-invitation-qr.webp",
      alt: "Snap and Share section of a Kuha digital invitation, with a QR code guests scan to upload their photos",
      caption: "The invitation carries the upload QR code.",
      width: 1080,
      height: 1920,
    },
    {
      src: "/images/kuha/kuha-demo-rsvp-form.webp",
      alt: "Kuha digital invitation RSVP form on a phone, with fields for name, mobile number, email, attendance, and number of guests",
      caption: "RSVP form on the digital invitation.",
      width: 1080,
      height: 1920,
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
  // From Kuha's payment dashboard, as of 24 September 2026. Revenue is left off on purpose.
  results: [
    { label: "Paid bookings", value: "34", story: "Hosts who chose Kuha to collect the photos from their celebration." },
    { label: "Refund-free", value: "100%", story: "Not one of the 34 bookings has been refunded." },
    { label: "Apps guests install", value: "0", story: "Every guest uploads from the phone browser they already have." },
  ] as KuhaResult[],
  resultsSource: "Booking figures as of September 2026.",
  // Supplied by Jesel as real customer quotes. Em dashes swapped for plain punctuation (repo rule).
  testimonials: [
    {
      quote: "Our photographer captured the big moments, but Kuha helped us see our wedding through our guests' eyes: the laughs at their tables, little candid moments, and photos we never knew were being taken. Those ended up being some of our favorites.",
      author: "Newlywed Couple",
    },
    {
      quote: "Kuha made collecting our wedding photos so easy. Our guests just scanned the QR code and uploaded their photos. No app, no account, no complicated instructions. We ended up with so many candid moments we would have otherwise missed.",
      author: "Wedding Host",
    },
    {
      quote: "What we loved most was how simple it was for everyone. Even our older relatives were able to scan the QR code and upload photos without needing to download anything. Super convenient!",
      author: "Kuha User",
    },
    {
      quote: "Before Kuha, I thought we'd have to message everyone after the event just to get their photos. Instead, everything was already in one gallery. It made reliving the celebration so much easier.",
      author: "Event Host",
    },
    {
      quote: "The live slideshow was such a fun addition to our event. Seeing everyone's photos appear throughout the celebration made the experience more interactive, and our guests really enjoyed it.",
      author: "Wedding Host",
    },
    {
      quote: "We loved having the invitation, RSVP tracking, and guest photos all connected in one place. It looked professional, was easy to share, and saved us so much time organizing everything.",
      author: "Event Organizer",
    },
    {
      quote: "Ang dali gamitin ng Kuha! We just shared the QR code and our guests started uploading right away. Hindi na namin kailangan mangulit after the event para makahingi ng pictures. Everything was already there.",
      author: "Event Host",
      lang: "fil",
    },
    {
      quote: "Scan. Upload. Done. Our guests didn't need an app or an account, and we got all the candid photos from our event in one place. Kuha made it incredibly easy.",
      author: "Kuha User",
    },
  ] as KuhaTestimonial[],
} as const;
