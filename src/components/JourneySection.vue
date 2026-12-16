<script setup>
import { Icon } from "@iconify/vue";
import { useI18n } from "vue-i18n";

const { t, tm, rt } = useI18n();
</script>

<template>
  <section
    id="journey"
    class="journey section-pad"
    aria-labelledby="journey-title"
  >
    <div class="section-heading">
      <div>
        <div class="section-kicker">
          <span aria-hidden="true">04</span> {{ t("pathLabel") }}
        </div>
        <h2 id="journey-title">{{ t("pathTitle") }}</h2>
      </div>
      <a
        class="text-link"
        href="https://www.linkedin.com/in/lucmsilva/details/certifications/"
        target="_blank"
        rel="noreferrer"
        >{{ t("allCredentials") }}
        <Icon icon="ph:arrow-up-right" aria-hidden="true"
      /></a>
    </div>
    <div class="journey-grid">
      <article class="education-card">
        <div class="education-label">
          <Icon
            class="education-icon"
            icon="ph:graduation-cap"
            aria-hidden="true"
          />
          {{ t("educationLabel") }}
        </div>
        <div class="timeline-line" aria-hidden="true"><span></span></div>
        <div class="education-year">{{ t("educationYears") }}</div>
        <h3>{{ t("education") }}</h3>
        <p>{{ t("school") }}</p>
        <div class="education-status">
          <span class="presence" aria-hidden="true"></span>{{ t("dates") }}
        </div>
      </article>
      <article class="credentials-card">
        <div class="credentials-head">
          <span>{{ t("certificationLabel") }}</span><Icon
            icon="ph:arrow-down-left"
            aria-hidden="true"
          />
        </div>
        <div class="credential-list">
          <div
            v-for="item in tm('credentials').slice(0, 5)"
            :key="item[1]"
            class="credential-row"
          >
            <span class="credential-year">{{ rt(item[0]) }}</span>
            <div>
              <strong>{{ rt(item[1]) }}</strong><span>{{ rt(item[2]) }}</span>
            </div>
            <Icon
              class="credential-arrow"
              icon="ph:arrow-up-right"
              aria-hidden="true"
            />
          </div>
        </div>
        <details class="credentials-more">
          <summary>{{ t("moreCredentials") }}</summary>
          <div class="credential-list">
            <div
              v-for="item in tm('credentials').slice(5)"
              :key="item[1]"
              class="credential-row"
            >
              <span class="credential-year">{{ rt(item[0]) }}</span>
              <div>
                <strong>{{ rt(item[1]) }}</strong><span>{{ rt(item[2]) }}</span>
              </div>
              <Icon
                class="credential-arrow"
                icon="ph:arrow-up-right"
                aria-hidden="true"
              />
            </div>
          </div>
        </details>
      </article>
    </div>
  </section>
</template>

<style scoped src="../styles/journey.css"></style>
