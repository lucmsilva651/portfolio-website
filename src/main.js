import { createApp } from "vue";
import { createI18n } from "vue-i18n";
import "./style.css";
import App from "./App.vue";
import { messages } from "./data/content.js";

const preferredLanguage =
  navigator.languages?.[0] || navigator.language || "en";
const locale = /^pt(?:-|$)/i.test(preferredLanguage) ? "pt" : "en";

const i18n = createI18n({
  legacy: false,
  locale,
  fallbackLocale: "en",
  messages,
});

document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";

createApp(App).use(i18n).mount("#app");
