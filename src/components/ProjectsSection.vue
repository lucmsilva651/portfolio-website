<script setup>
import { Icon } from "@iconify/vue";
import { useI18n } from "vue-i18n";

const { t, tm, rt } = useI18n();
const coverIcons = [
  "ph:music-notes",
  "ph:robot",
  "ph:compass",
  "ph:cloud-sun",
  "ph:waveform",
  "ph:moon-stars",
];
</script>

<template>
  <section
    id="projects"
    class="projects section-pad"
    aria-labelledby="projects-title"
  >
    <div class="section-heading">
      <div>
        <div class="section-kicker">
          <span aria-hidden="true">02</span> {{ t("projectsLabel") }}
        </div>
        <h2 id="projects-title">{{ t("projectsTitle") }}</h2>
        <p>{{ t("projectsSub") }}</p>
      </div>
      <a
        class="text-link"
        href="https://github.com/lucmsilva651?tab=repositories"
        target="_blank"
        rel="noreferrer"
        >GitHub <Icon icon="ph:arrow-up-right" aria-hidden="true"
      /></a>
    </div>
    <div class="project-grid">
      <a
        v-for="(project, index) in tm('projects')"
        :key="project.href"
        class="project-card"
        :class="`cover-${index + 1}`"
        :href="project.href"
        target="_blank"
        rel="noreferrer"
      >
        <div class="project-cover" aria-hidden="true">
          <Icon :icon="coverIcons[index]" />
          <span>{{ String(index + 1).padStart(2, "0") }}</span>
        </div>
        <div class="project-top">
          <span class="project-type">{{ rt(project.type) }}</span>
        </div>
        <div class="project-title-row">
          <h3>{{ rt(project.name) }}</h3>
          <Icon
            class="external-arrow"
            icon="ph:arrow-up-right"
            aria-hidden="true"
          />
        </div>
        <p class="project-description">{{ rt(project.desc) }}</p>
        <div class="project-stack">
          <span v-for="tag in project.stack" :key="tag">{{ rt(tag) }}</span>
        </div>
        <div class="project-meta">
          <span>{{ rt(project.meta) }}</span>
          <span class="project-link-label">{{ t("projectLinkLabel") }}</span>
        </div>
      </a>
    </div>
  </section>
</template>

<style scoped src="../styles/projects.css"></style>
