import "./styles/base.css";
import "./styles/header.css";
import "./styles/hero.css";
import "./styles/about.css";
import "./styles/styles-section.css";
import "./styles/stats.css";
import "./styles/service.css";
import "./styles/feedback.css";
import "./styles/faq.css";
import "./styles/newsletter.css";
import "./styles/floating.css";
import "./styles/footer.css";

import { Header } from "./components/Header.js";
import { Hero } from "./components/Hero.js";
import { About } from "./components/About.js";
import { StylesSection } from "./components/StylesSection.js";
import { Stats } from "./components/Stats.js";
import { Services } from "./components/Services.js";
import { Feedback } from "./components/Feedback.js";
import { FAQ } from "./components/FAQ.js";
import { Newsletter } from "./components/Newsletter.js";
import { Floating } from "./components/Floating.js";
import { Footer } from "./components/Footer.js";

document.querySelector("#app").innerHTML = `
  ${Header()}
  <main>
    ${Hero()}
    ${About()}
    ${StylesSection()}
    ${Stats()}
    ${Services()}
    ${Feedback()}
    ${FAQ()}
    ${Newsletter()}
    ${Floating()}
  </main>
  ${Footer()}
`;

// Hamburger
document.getElementById("hamburger")?.addEventListener("click", () => {
	document.getElementById("mobileMenu")?.classList.toggle("open");
});
