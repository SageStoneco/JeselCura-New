// Centralized brand + photo assets. Logo SVGs live in public/ so browsers, crawlers,
// and social preview tools can request stable, non-hashed URLs directly.
import portraitProfessional from "../../imports/Jess-Portrait.JPG";
import portraitCasual from "../../imports/IMG_1983.jpeg";

export const brand = {
  wordmarkHorizontal: "/jesel-cura-wordmark.svg",
  monogram: "/jesel-cura-monogram.svg",
  wordmarkStacked: "/jesel-cura-stacked.svg",
  portraitProfessional,
  portraitCasual,
};

export const contactInfo = {
  name: "Jesel Cura",
  role: "Operations & Customer Success Strategist",
  email: "hello@jeselcura.me",
  location: "Remote · Working across global time zones",
  calendar: "https://cal.com/jeselcura",
  linkedin: "https://www.linkedin.com/in/jeselcura",
};
