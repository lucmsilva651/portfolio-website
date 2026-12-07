<script setup>
import { Icon } from "@iconify/vue";
import { useI18n } from "vue-i18n";

const { t, tm, rt } = useI18n();
</script>

<template>
  <section id="about" class="about section-pad" aria-labelledby="about-title">
    <div class="section-kicker">
      <span aria-hidden="true">01</span> {{ t("aboutLabel") }}
    </div>
    <div class="about-grid">
      <div class="about-summary">
        <h2 id="about-title">
          {{ t("aboutTitle")
          }}<Icon
            icon="ph:sparkle-fill"
            class="about-star"
            aria-hidden="true"
          />
        </h2>
        <div class="about-highlights">
          <h3>{{ t("aboutHighlightsTitle") }}</h3>
          <ul>
            <li v-for="item in tm('aboutHighlights')" :key="item.icon">
              <Icon :icon="item.icon" aria-hidden="true" /><span
                ><strong>{{ rt(item.title) }}</strong
                ><small>{{ rt(item.text) }}</small></span
              >
            </li>
          </ul>
        </div>
      </div>
      <div class="about-copy">
        <p>{{ t("aboutText") }}</p>
      </div>
    </div>
    <div class="about-stats">
      <div class="stat">
        <strong>{{ t("aboutStatTechnicalValue") }}</strong><span>{{
          t("aboutStatTechnical")
        }}</span>
      </div>
      <div class="stat">
        <strong>Vue<span class="stat-dot">.</span></strong
        ><span>{{ t("aboutStatTech") }}</span>
      </div>
      <div class="stat">
        <strong><Icon icon="ph:infinity" aria-hidden="true" /></strong
        ><span>{{ t("aboutStatIdeas") }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped src="../styles/about.css"></style>

<style scoped>
.about-summary {
  display: flex;
  min-height: 100%;
  flex-direction: column;
}
.about-highlights {
  margin-top: 38px;
}
.about-highlights h3 {
  margin: 0;
  color: var(--muted);
  font: 500 12px var(--mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.about-highlights ul {
  display: grid;
  gap: 17px;
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
}
.about-highlights li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}
.about-highlights li > svg {
  width: 20px;
  height: 20px;
  flex: 0 0 20px;
  margin-top: 2px;
  color: var(--mauve);
}
.about-highlights li > span {
  display: grid;
  gap: 4px;
}
.about-highlights strong {
  font-size: 14px;
  font-weight: 600;
}
.about-highlights small {
  color: var(--muted);
  font-size: 12px;
  line-height: 1.5;
}
.about-stats {
  grid-template-columns: repeat(3, 1fr);
}
.stat:nth-child(3) {
  border-right: 0;
}
@media (max-width: 640px) {
  .about-highlights {
    margin-top: 20px;
  }
  .about-highlights ul {
    grid-template-columns: 1fr;
  }
  .about-stats {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .stat {
    padding: 12px 10px;
  }
  .stat > span {
    font-size: 10px;
  }
}
</style>
