<script setup>
import { useI18n } from "vue-i18n";

const { t, tm, rt, locale } = useI18n();
const navTargets = [
  "#top",
  "#about",
  "#projects",
  "#skills",
  "#journey",
  "#contact",
];
</script>

<template>
  <header class="topbar">
    <a class="wordmark" href="#top" :aria-label="t('homeLink')">lucmsilva</a>
    <nav class="desktop-nav" :aria-label="t('navLabel')">
      <a v-for="(label, i) in tm('nav')" :key="i" :href="navTargets[i]">{{
        rt(label)
      }}</a>
    </nav>
    <div class="nav-actions">
      <div
        class="language-switch"
        role="group"
        :aria-label="t('languageSwitch')"
      >
        <button
          :class="{ active: locale === 'pt' }"
          :aria-pressed="locale === 'pt'"
          @click="locale = 'pt'"
        >
          PT
        </button>
        <span></span>
        <button
          :class="{ active: locale === 'en' }"
          :aria-pressed="locale === 'en'"
          @click="locale = 'en'"
        >
          EN
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped src="../styles/header.css"></style>

<style scoped>
@media (max-width: 640px) {
  .desktop-nav {
    justify-content: space-between;
    overflow: visible;
    gap: 18px;
  }
  .desktop-nav a:nth-child(2),
  .desktop-nav a:nth-child(4) {
    display: none;
  }
}
</style>
