<script setup>
import { Icon } from "@iconify/vue";
import { useI18n } from "vue-i18n";
import { LiquidGlass } from "@wxperia/liquid-glass-vue";

const { t } = useI18n();
</script>

<template>
  <section class="hero section-pad" aria-labelledby="page-title">
    <div class="hero-copy">
      <p class="availability-badge"><span class="presence" aria-hidden="true"></span>{{ t("availability") }}</p>
      <h1 id="page-title">
        {{ t("headline")
        }}<Icon
          icon="ph:sparkle-fill"
          class="headline-accent"
          aria-hidden="true"
        />
      </h1>
      <p class="hero-intro">{{ t("intro") }}</p>
      <div class="hero-actions">
        <a class="button button-primary" href="#projects"
          >{{ t("projectsLink") }}
          <Icon icon="ph:arrow-up-right" aria-hidden="true"
        /></a>
        <a
          class="button button-quiet"
          href="https://www.linkedin.com/in/lucmsilva/"
          target="_blank"
          rel="noreferrer"
          >{{ t("resumeLink") }}
          <Icon icon="ph:arrow-up-right" aria-hidden="true"
        /></a>
      </div>
    </div>
    <div class="hero-visual">
      <div class="visual-orbit orbit-one" aria-hidden="true"></div>
      <div class="visual-orbit orbit-two" aria-hidden="true"></div>
      <LiquidGlass class="profile-glass" :displacement-scale="48" :blur-amount="0.08" :saturation="165" :aberration-intensity="1.6" :elasticity="0.18" :corner-radius="36" padding="0">
      <div class="profile-card">
        <div class="profile-card-top">
          <span>{{ t("portfolioLabel") }}</span><span
            class="tiny-square"
            aria-hidden="true"
            ><Icon icon="ph:arrow-up-right" aria-hidden="true"
          /></span>
        </div>
        <div class="profile-image-wrap">
          <img
            src="https://avatars.githubusercontent.com/u/90426410?v=4&s=320"
            :alt="t('profileImageAlt')"
            width="320"
            height="320"
            fetchpriority="high"
            decoding="async"
          /><span class="image-spark" aria-hidden="true"
            ><Icon icon="ph:sparkle-fill"
          /></span>
        </div>
        <div class="profile-name">
          Lucas Gabriel<br /><span>Machado da Silva</span>
        </div>
        <div class="profile-meta">
          <span class="presence" aria-hidden="true"></span>
          {{ t("profileLocation") }}
        </div>
        <div class="profile-bottom">
          <span>{{ t("buildLine") }}</span>
        </div>
      </div>
      </LiquidGlass>
      <div class="floating-note note-code">
        <span class="note-icon"><Icon icon="ph:code" aria-hidden="true" /></span
        ><span
          >{{ t("codeNote") }}<br /><b>{{ t("curiosityNote") }}</b></span
        >
      </div>
    </div>
  </section>
</template>

<style scoped src="../styles/hero.css"></style>
