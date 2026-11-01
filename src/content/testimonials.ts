/**
 * Client feedback from Jesel's Upwork contract history (screenshots supplied
 * by Jesel, September 2026). Quotes are verbatim; the one trimmed quote marks
 * the cut with an ellipsis. Earnings and hourly rates are left off on purpose.
 */

export type Testimonial = {
  quote: string;
  /** The Upwork contract title, which is what the review is attached to. */
  project: string;
  rating: number;
  period: string;
  /** Upwork "Endorsed by client" tags, when the client gave any. */
  endorsements?: string[];
  /** Hours on the contract, shown as the data point that backs a short quote. */
  hours?: string;
};

/**
 * Recent testimonials from operating roles (Director of Operations, Business
 * Development and Operations Lead, client stakeholders). When this list has
 * entries, they lead the testimonials section and the Upwork reviews move to a
 * supporting row. Add only verbatim, approved quotes with a real name and title.
 */
export type OperatorTestimonial = {
  quote: string;
  name: string;
  title: string;
  company: string;
  /** Optional one-line result, in the person's words or confirmed with them. */
  outcome?: string;
};

export const operatorTestimonials: OperatorTestimonial[] = [];

export const featuredTestimonial: Testimonial = {
  quote:
    "We worked with Jess temporarily to help train a less experienced customer service rep and also to update our store operations guide. Jess was easy to communicate with and was great during the onboarding phase … I would highly recommend hiring Jess.",
  project: "Ecommerce VA Manager",
  rating: 4.9,
  period: "2018",
  endorsements: ["Clear Communicator"],
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Jesel went above and beyond to complete his assignment, which he delivered well ahead of schedule. I enjoyed working with him and will certainly hire him again for similar projects.",
    project: "Administrative Assistant, home care agency",
    rating: 5,
    period: "2017",
    endorsements: ["Accountable for Outcomes", "Reliable", "Collaborative"],
  },
  {
    quote: "Jesse has been a great asset to the company and we are sad that he is leaving. We wish him the best.",
    project: "Customer Service Representative",
    rating: 5,
    period: "2020 to 2021",
    hours: "3,362 hours",
  },
  {
    quote: "Jesel killed it. Helped me out a ton with my Amazon business!",
    project: "Product management",
    rating: 5,
    period: "2018",
    endorsements: ["Solution Oriented"],
  },
];

/** Short lines for the moving ribbon under the testimonials. */
export const shortPraise = [
  { quote: "10/10, A+, AMAZING JOB!", project: "Customer Service Representative, US hours" },
  { quote: "Got work done as needed in a timely manner. Would recommend", project: "Reliable Virtual Assistants" },
];

/** Every distinct "Endorsed by client" tag across the reviews. */
export const endorsements = ["Clear Communicator", "Solution Oriented", "Reliable", "Collaborative", "Accountable for Outcomes"];

export const testimonialsSource = "Reviews from my earlier freelance contracts on Upwork, 2017 to 2021, before the operations leadership roles above.";
export const upworkProfile = "https://www.upwork.com/freelancers/jeselcura";
