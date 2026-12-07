<script setup>
import { onMounted, watch } from "vue";
import { useI18n } from "vue-i18n";

import SiteHeader from "./components/SiteHeader.vue";
import HeroSection from "./components/HeroSection.vue";
import AboutSection from "./components/AboutSection.vue";
import ProjectsSection from "./components/ProjectsSection.vue";
import SkillsSection from "./components/SkillsSection.vue";
import JourneySection from "./components/JourneySection.vue";
import ContactSection from "./components/ContactSection.vue";
import SiteFooter from "./components/SiteFooter.vue";

const { locale, t } = useI18n();
const pageTitles = {
  pt: "Lucas Gabriel Machado da Silva, Desenvolvedor de software",
  en: "Lucas Gabriel Machado da Silva, Software developer",
};
const updatePageMetadata = () => {
  const value = locale.value;
  document.documentElement.lang = value === "pt" ? "pt-BR" : "en";
  const title = pageTitles[value] ?? pageTitles.en;
  document.title = title;
  document.querySelector("title")?.replaceChildren(title);
  document.querySelector('meta[name="title"]')?.setAttribute("content", title);
  document
    .querySelector('meta[property="og:title"]')
    ?.setAttribute("content", title);
  document
    .querySelector('meta[property="twitter:title"]')
    ?.setAttribute("content", title);
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", t("pageDescription"));
  document
    .querySelector('meta[property="og:description"]')
    ?.setAttribute("content", t("pageDescription"));
  document
    .querySelector('meta[property="twitter:description"]')
    ?.setAttribute("content", t("pageDescription"));
  document
    .querySelector('meta[property="og:locale"]')
    ?.setAttribute("content", value === "pt" ? "pt_BR" : "en_US");
};
onMounted(updatePageMetadata);
watch(locale, updatePageMetadata, { flush: "post" });
</script>

<template>
  <div id="top" class="site-shell">
    <a class="skip-link" href="#main-content">{{ t("skipToContent") }}</a>
    <SiteHeader />
    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <JourneySection />
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
</template>
