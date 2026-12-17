<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { Icon } from "@iconify/vue";
import { donationAddresses } from "./data/content.js";
import { vLiquidGlass } from "@shulya/liquid-glass/vue";

const { locale, t, tm } = useI18n();
const copied = ref("");
const showAllCredentials = ref(false);
const navIds = ["inicio", "sobre", "projetos", "competencias", "formacao", "contato"];
const credentials = computed(() => tm("credentials"));
const visibleCredentials = computed(() =>
  showAllCredentials.value ? credentials.value : credentials.value.slice(0, 5),
);
const availability = computed(() =>
  locale.value === "pt"
    ? "Aberto a estágio, jovem aprendiz e projetos em tecnologia"
    : "Open to internships, apprenticeships, and tech projects",
);
const projectIcons = [
  "ph:music-notes",
  "ph:telegram-logo",
  "ph:briefcase",
  "ph:cloud-sun",
  "ph:waveform",
  "ph:youtube-logo",
];

const titles = {
  pt: "Lucas Gabriel Machado da Silva, Desenvolvedor de software",
  en: "Lucas Gabriel Machado da Silva, Software developer",
};
function updateMetadata() {
  document.documentElement.lang = locale.value === "pt" ? "pt-BR" : "en";
  document.title = titles[locale.value] ?? titles.en;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", t("pageDescription"));
}
const donateLabel = computed(() => (locale.value === "pt" ? "Doar" : "Donate"));
onMounted(() => {
  updateMetadata();
  // URL handler: /doar, /donate, ?doar e #doar abrem direto nas doações
  const path = window.location.pathname.replace(/\/+$/, "");
  const params = new URLSearchParams(window.location.search);
  if (["/doar", "/donate"].includes(path) || params.has("doar") || params.has("donate")) {
    history.replaceState(null, "", "/#doar");
  }
  if (window.location.hash === "#doar") {
    requestAnimationFrame(() =>
      document.getElementById("doar")?.scrollIntoView({ behavior: "smooth" }),
    );
  }
});
watch(locale, updateMetadata);

async function copyAddress(key, value) {
  try {
    await navigator.clipboard.writeText(value);
    copied.value = key;
    setTimeout(() => (copied.value = ""), 2000);
  } catch {
    copied.value = "";
  }
}
</script>

<template>
  <div id="top" class="shell">
    <div class="aurora" aria-hidden="true">
      <span class="blob blob-a"></span>
      <span class="blob blob-b"></span>
      <span class="blob blob-c"></span>
    </div>

    <a class="skip" href="#main">{{ t("skipToContent") }}</a>

    <header
      class="topbar glass"
      v-liquid-glass="{ rim: 18, ior: 1.46, height: 20, frosted: 22, fusion: false }"
    >
      <a class="wordmark" href="#inicio" :aria-label="t('homeLink')">
        <img
          src="https://avatars.githubusercontent.com/u/90426410?v=4&s=80"
          alt=""
          width="36"
          height="36"
        />
        <span>Lucas Gabriel</span>
      </a>
      <nav :aria-label="t('navLabel')">
        <a v-for="(item, i) in tm('nav')" :key="item" :href="`#${navIds[i]}`">
          {{ item }}
        </a>
        <a class="donate-link" href="#doar">{{ donateLabel }}</a>
      </nav>
      <div class="lang" role="group" :aria-label="t('languageSwitch')">
        <button
          type="button"
          :class="{ active: locale === 'pt' }"
          @click="locale = 'pt'"
        >
          PT
        </button>
        <button
          type="button"
          :class="{ active: locale === 'en' }"
          @click="locale = 'en'"
        >
          EN
        </button>
      </div>
    </header>

    <main id="main">
      <section id="inicio" class="hero">
        <div class="hero-copy">
          <p class="badge glass">
            <span class="dot" aria-hidden="true"></span>{{ availability }}
          </p>
          <p class="kicker">{{ t("portfolioLabel") }} · {{ t("profileLocation") }}</p>
          <h1>{{ t("headline") }}</h1>
          <p class="intro">{{ t("intro") }}</p>
          <div class="actions">
            <a class="btn btn-primary" href="#projetos">{{ t("projectsLink") }}</a>
            <a
              class="btn glass"
              href="https://www.linkedin.com/in/lucmsilva"
              target="_blank"
              rel="noreferrer"
            >
              {{ t("resumeLink") }}
            </a>
          </div>
        </div>

        <figure class="profile">
          <div
            class="profile-ring glass"
            v-liquid-glass="{ rim: 22, ior: 1.46, height: 22, frosted: 18, fusion: false }"
          >
            <img
              src="https://avatars.githubusercontent.com/u/90426410?v=4&s=640"
              :alt="t('profileImageAlt')"
              width="640"
              height="640"
            />
          </div>
          <figcaption class="glass">
            <strong>Lucas Gabriel Machado da Silva</strong>
            <span>{{ t("buildLine") }}</span>
          </figcaption>
        </figure>
      </section>

      <section id="sobre" class="section">
        <p class="kicker">{{ t("aboutLabel") }}</p>
        <h2>{{ t("aboutTitle") }}</h2>
        <div class="about-grid">
          <article class="card glass about-text">
            <p>{{ t("aboutText") }}</p>
          </article>
          <div class="about-side">
            <article
              v-for="item in tm('aboutHighlights')"
              :key="item.title"
              class="card glass highlight"
            >
              <Icon :icon="item.icon" aria-hidden="true" />
              <div>
                <h3>{{ item.title }}</h3>
                <p>{{ item.text }}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="projetos" class="section">
        <p class="kicker">{{ t("projectsLabel") }}</p>
        <h2>{{ t("projectsTitle") }}</h2>
        <p class="section-sub">{{ t("projectsSub") }}</p>
        <div class="projects-grid">
          <a
            v-for="(project, i) in tm('projects')"
            :key="project.name"
            class="card glass project"
            :href="project.href"
            target="_blank"
            rel="noreferrer"
          >
            <div class="project-cover" :class="`cover-${i + 1}`">
              <Icon :icon="projectIcons[i]" aria-hidden="true" />
            </div>
            <div class="project-body">
              <p class="project-type">{{ project.type }}</p>
              <h3>{{ project.name }}</h3>
              <p>{{ project.desc }}</p>
              <ul class="chips">
                <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
              </ul>
              <p class="project-meta">
                {{ project.meta }}
                <Icon icon="ph:arrow-up-right" aria-hidden="true" />
              </p>
            </div>
          </a>
        </div>
      </section>

      <section id="competencias" class="section">
        <p class="kicker">{{ t("skillsLabel") }}</p>
        <h2>{{ t("skillsTitle") }}</h2>
        <p class="section-sub">{{ t("skillsAside") }}</p>
        <div class="skills-grid">
          <article
            v-for="group in tm('skillGroups')"
            :key="group.title"
            class="card glass skill"
          >
            <h3>{{ group.title }}</h3>
            <ul>
              <li v-for="item in group.items" :key="item">{{ item }}</li>
            </ul>
          </article>
        </div>
        <article class="card glass languages">
          <div>
            <p class="kicker">{{ t("languageLabel") }}</p>
            <h3>{{ t("languageCaption") }}</h3>
          </div>
          <ul>
            <li v-for="lang in tm('languages')" :key="lang[0]">
              <strong>{{ lang[0] }}</strong><span>{{ lang[1] }}</span>
            </li>
          </ul>
        </article>
      </section>

      <section id="formacao" class="section">
        <p class="kicker">{{ t("pathLabel") }}</p>
        <h2>{{ t("pathTitle") }}</h2>
        <div class="journey-grid">
          <article class="card glass education">
            <p class="kicker">{{ t("educationYears") }}</p>
            <h3>{{ t("education") }}</h3>
            <p>{{ t("school") }}</p>
            <p class="dates">{{ t("dates") }}</p>
          </article>
          <article class="card glass credentials">
            <p class="kicker">{{ t("certificationLabel") }}</p>
            <ul>
              <li v-for="cred in visibleCredentials" :key="cred[1]">
                <span class="year">{{ cred[0] }}</span>
                <div>
                  <strong>{{ cred[1] }}</strong>
                  <span>{{ cred[2] }}</span>
                </div>
              </li>
            </ul>
            <div class="cred-actions">
              <button
                v-if="credentials.length > 5"
                type="button"
                class="btn glass btn-small"
                @click="showAllCredentials = !showAllCredentials"
              >
                {{
                  showAllCredentials
                    ? locale === "pt"
                      ? "Mostrar menos"
                      : "Show less"
                    : locale === "pt"
                      ? `Ver todos (${credentials.length})`
                      : `See all (${credentials.length})`
                }}
              </button>
              <a
                class="btn glass btn-small"
                href="https://www.linkedin.com/in/lucmsilva/details/certifications/"
                target="_blank"
                rel="noreferrer"
              >
                {{ t("allCredentials") }}
              </a>
            </div>
          </article>
        </div>
      </section>

      <section id="contato" class="section contact">
        <div class="contact-grid">
          <div class="contact-copy">
            <p class="kicker">{{ t("contactLabel") }}</p>
            <h2>{{ t("contactTitle") }}</h2>
            <p class="section-sub">{{ t("contactText") }}</p>
            <div class="actions">
              <a
                class="btn btn-primary"
                href="https://t.me/LucasAndroid"
                target="_blank"
                rel="noreferrer"
              >
                {{ t("telegram") }}
              </a>
              <a class="btn glass" href="mailto:lucmsilva651@gmail.com">
                {{ t("email") }}
              </a>
            </div>
          </div>
          <div
            class="contact-socials card glass"
            v-liquid-glass="{ rim: 20, ior: 1.46, height: 20, frosted: 24, fusion: false }"
          >
            <h3>{{ t("socialsTitle") }}</h3>
            <ul class="socials">
              <li v-for="social in tm('socials')" :key="social[0]">
                <a
                  class="glass"
                  :href="social[1]"
                  target="_blank"
                  rel="noreferrer"
                  :aria-label="social[0]"
                >
                  <Icon :icon="social[2]" aria-hidden="true" />
                  <span>{{ social[0] }}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="doar" class="section donations-section">
        <p class="kicker">{{ donateLabel }}</p>
        <h2>{{ t("donationsTitle") }}</h2>
        <p class="section-sub">{{ t("donationsNote") }}</p>
        <div class="donation-grid">
          <article class="card glass donation featured">
            <span>{{ t("donationPix") }}</span>
            <code>lucmsilva651@gmail.com</code>
            <button
              type="button"
              class="btn btn-primary btn-small"
              @click="copyAddress('pix', 'lucmsilva651@gmail.com')"
            >
              {{ copied === "pix" ? t("copied") : t("copyAddress") }}
            </button>
          </article>
          <article
            v-for="address in donationAddresses"
            :key="address[0]"
            class="card glass donation"
          >
            <span>{{ t("donationCrypto") }} · {{ address[0] }}</span>
            <code>{{ address[1] }}</code>
            <button
              type="button"
              class="btn glass btn-small"
              @click="copyAddress(address[0], address[1])"
            >
              {{ copied === address[0] ? t("copied") : t("copyAddress") }}
            </button>
          </article>
        </div>
      </section>
    </main>

    <footer>
      <p>Lucas Gabriel Machado da Silva · {{ t("profileLocation") }}</p>
      <a href="#top">{{ t("top") }}</a>
    </footer>
  </div>
</template>
