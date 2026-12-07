<script setup>
import { Icon } from "@iconify/vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
</script>

<template>
  <footer class="footer">
    <a class="wordmark" href="#top" :aria-label="t('homeLink')">lucmsilva</a
    ><a class="back-top" href="#top"
      >{{ t("top") }} <Icon icon="ph:arrow-up" aria-hidden="true"
    /></a>
  </footer>
</template>

<style scoped src="../styles/footer.css"></style>
