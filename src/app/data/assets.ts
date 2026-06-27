// Centralized brand + photo assets. Imported as ES modules so Vite hashes them
// for production. Never reference the raw path strings directly in JSX.
import wordmarkHorizontal from "../../imports/2B3392B9-EED1-4331-AEAF-20CFE1C3D000.png";
import monogram from "../../imports/45D0B631-E0C8-4971-957A-40A42A6EB2A7.png";
import wordmarkStacked from "../../imports/8A688B76-4D69-4F93-AD9C-DE9A4C849ED4.png";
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
