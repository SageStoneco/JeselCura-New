// Centralized brand + photo assets. Imported as ES modules so Vite hashes them
// for production. Never reference the raw path strings directly in JSX.
import wordmarkHorizontal from "../../assets/jesel-cura-wordmark.svg";
import monogram from "../../assets/jesel-cura-monogram.svg";
import wordmarkStacked from "../../assets/jesel-cura-stacked.svg";
import portraitProfessional from "../../imports/Jess-Portrait.JPG";
import portraitCasual from "../../imports/IMG_1983.jpeg";

export const brand = {
  wordmarkHorizontal,
  monogram,
  wordmarkStacked,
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
