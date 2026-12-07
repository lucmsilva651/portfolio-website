<script setup>
import { Icon } from "@iconify/vue";
import { useI18n } from "vue-i18n";

const { t, tm, rt } = useI18n();
</script>

<template>
  <section
    id="skills"
    class="skills section-pad"
    aria-labelledby="skills-title"
  >
    <div class="section-heading">
      <div>
        <div class="section-kicker">
          <span aria-hidden="true">03</span> {{ t("skillsLabel") }}
        </div>
        <h2 id="skills-title">{{ t("skillsTitle") }}</h2>
      </div>
      <div class="skills-aside">{{ t("skillsAside") }}</div>
    </div>
    <div class="skill-grid">
      <article
        v-for="(group, index) in tm('skillGroups')"
        :key="index"
        class="skill-card"
      >
        <div class="skill-card-head">
          <span class="skill-index" aria-hidden="true">0{{ index + 1 }}</span
          ><Icon
            class="skill-glyph"
            :icon="
              ['ph:code', 'ph:desktop', 'ph:paint-brush', 'ph:users-three'][
                index
              ]
            "
            aria-hidden="true"
          />
        </div>
        <h3>{{ rt(group.title) }}</h3>
        <ul>
          <li v-for="item in group.items" :key="item">
            <Icon
              class="skill-check"
              icon="ph:arrow-up-right"
              aria-hidden="true"
            />{{ rt(item) }}
          </li>
        </ul>
      </article>
    </div>
    <div class="language-strip">
      <div class="language-title">
        <Icon class="language-icon" icon="ph:translate" aria-hidden="true" />
        <div>
          <span class="mini-label">{{ t("languageLabel") }}</span><span
            class="language-caption"
            >{{ t("languageCaption") }}</span
          >
        </div>
      </div>
      <div class="language-items">
        <div v-for="item in tm('languages')" :key="item[0]">
          <strong>{{ rt(item[0]) }}</strong><span>{{ rt(item[1]) }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped src="../styles/skills.css"></style>
