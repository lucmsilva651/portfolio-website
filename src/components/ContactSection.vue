<script setup>
import { ref } from "vue";
import { Icon } from "@iconify/vue";
import { useI18n } from "vue-i18n";
import { donationAddresses } from "../data/content.js";

const { t, tm, rt } = useI18n();

const copied = ref("");

const copyAddress = async (label, value) => {
  await navigator.clipboard.writeText(value);
  copied.value = label;
  window.setTimeout(() => {
    copied.value = "";
  }, 1800);
};
</script>

<template>
  <section
    id="contact"
    class="contact section-pad"
    aria-labelledby="contact-title"
  >
    <div class="contact-orb" aria-hidden="true"></div>
    <div class="section-kicker">
      <span aria-hidden="true">05</span> {{ t("contactLabel") }}
    </div>
    <div class="contact-grid">
      <div class="contact-heading">
        <h2 id="contact-title">
          {{ t("contactTitle")
          }}<Icon icon="ph:sparkle-fill" aria-hidden="true" />
        </h2>
        <div class="contact-socials">
          <h3>{{ t("socialsTitle") }}</h3>
          <div class="social-links">
            <a
              v-for="social in tm('socials')"
              :key="social[1]"
              :href="social[1]"
              :aria-label="rt(social[0])"
              target="_blank"
              rel="noreferrer"
              ><Icon :icon="social[2]" aria-hidden="true" /><span>{{
                rt(social[0])
              }}</span></a
            >
          </div>
        </div>
      </div>
      <div class="contact-copy">
        <p>{{ t("contactText") }}</p>
        <a
          class="button button-light"
          href="https://t.me/LucasAndroid"
          target="_blank"
          rel="noreferrer"
          ><Icon icon="fa6-brands:telegram" aria-hidden="true" />{{
            t("telegram")
          }}</a
        ><a class="email-link" href="mailto:lucmsilva651@gmail.com">{{
          t("email")
        }}</a>
      </div>
    </div>
    <details class="donations">
      <summary class="donations-summary">{{ t("supportToggle") }}</summary>
      <div class="donations-heading">
        <Icon icon="ph:heart" aria-hidden="true" />
        <div>
          <h3>{{ t("donationsTitle") }}</h3>
          <p>{{ t("donationsNote") }}</p>
        </div>
      </div>
      <div class="donation-options">
        <div class="donation-card">
          <span class="mini-label">{{ t("donationPix") }}</span><strong
            >lucmsilva651@gmail.com</strong
          ><button
            @click="copyAddress('pix', 'lucmsilva651@gmail.com')"
            :aria-label="copied === 'pix' ? t('copied') : t('copyAddress')"
          >
            <Icon icon="ph:copy" aria-hidden="true" />
            {{ copied === "pix" ? t("copied") : t("copyAddress") }}
          </button>
        </div>
        <div
          v-for="address in donationAddresses"
          :key="address[0]"
          class="donation-card"
        >
          <span class="mini-label"
            >{{ t("donationCrypto") }}, {{ address[0] }}</span
          ><strong>{{ address[1] }}</strong
          ><button
            @click="copyAddress(address[0], address[1])"
            :aria-label="copied === address[0] ? t('copied') : t('copyAddress')"
          >
            <Icon icon="ph:copy" aria-hidden="true" />
            {{ copied === address[0] ? t("copied") : t("copyAddress") }}
          </button>
        </div>
      </div>
    </details>
    <span class="sr-only" aria-live="polite">{{
      copied ? t("copied") : ""
    }}</span>
  </section>
</template>

<style scoped src="../styles/contact.css"></style>
