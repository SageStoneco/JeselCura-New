// Centralized brand + photo assets. Logo SVGs are imported from src/assets so Vite
// fingerprints them into the production bundle for Vercel while the same files remain
// in public/ for crawlers and direct, stable URL requests.
import wordmarkHorizontal from "../../assets/jesel-cura-wordmark.svg";
import monogram from "../../assets/jesel-cura-monogram.svg";
import monogramDark from "../../assets/jesel-cura-monogram-dark.svg";
import wordmarkStacked from "../../assets/jesel-cura-stacked.svg";
import portraitProfessional from "../../imports/Jess-Portrait.JPG";
import portraitCasual from "../../imports/IMG_1983.jpeg";

export const brand = {
  wordmarkHorizontal,
  monogram,
  monogramDark,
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
