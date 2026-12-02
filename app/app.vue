<script setup lang="ts">
/**
 * Exposes the current locale to the document (`<html lang="...">`)
 * for accessibility and SEO, plus canonical/og locale tags.
 */
const head = useLocaleHead();
useHead(() => ({
    htmlAttrs: head.value.htmlAttrs,
    link: [...(head.value.link || [])],
    meta: [...(head.value.meta || [])],
}));
useHead({
    script: [{ innerHTML: headInitScript, tagPriority: "critical" }],
});
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
