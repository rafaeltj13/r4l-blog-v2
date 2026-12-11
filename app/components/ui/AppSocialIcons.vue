<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'icons' | 'text' }>(), { variant: 'icons' })

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/rafaeltj13',
    icon: 'simple-icons:github'
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/rafael-de-ara%C3%BAjo-14b5b1117/',
    icon: 'simple-icons:linkedin'
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com/rafaeldearaujo_',
    icon: 'simple-icons:instagram'
  }
]
</script>

<template>
  <div v-if="variant === 'text'" class="flex items-center justify-center border-t border-base-content/10">
    <template v-for="(link, index) in socialLinks" :key="link.name">
      <span v-if="index > 0" class="text-base-content/30" aria-hidden="true">·</span>
      <a
        :href="link.url"
        target="_blank"
        rel="noopener noreferrer"
        class="font-title inline-flex h-11 items-center px-2.5 text-xs font-semibold uppercase tracking-widest text-base-content/60 transition-colors hover:text-primary"
      >
        {{ link.name }}
      </a>
    </template>
  </div>
  <div v-else class="items-center">
    <a
      v-for="link in socialLinks"
      :key="link.name"
      :href="link.url"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex size-11 items-center justify-center rounded-field text-base-content transition-colors hover:text-primary"
      :aria-label="link.name"
    >
      <Icon :name="link.icon" :size="20" />
    </a>
  </div>
</template>
