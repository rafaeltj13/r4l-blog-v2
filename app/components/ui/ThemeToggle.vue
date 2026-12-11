<script setup lang="ts">
const themes = [
  "light",
  "dark",
  "cupcake",
  "bumblebee",
  "emerald",
  "corporate",
  "synthwave",
  "retro",
  "cyberpunk",
  "valentine",
  "halloween",
  "garden",
  "forest",
  "aqua",
  "lofi",
  "pastel",
  "fantasy",
  "wireframe",
  "black",
  "luxury",
  "dracula",
  "cmyk",
  "autumn",
  "business",
  "acid",
  "lemonade",
  "night",
  "coffee",
  "winter",
  "dim",
  "nord",
  "sunset",
]

const currentTheme = ref('light')
const menuId = useId()
const { isOpen, rootRef, triggerRef, toggle, onKeydown, onFocusout } = useDropdownMenu()

onMounted(() => {
  // Initialize theme from HTML attribute or localStorage if available
  const html = document.querySelector('html')
  const savedTheme = localStorage.getItem('theme') || html?.getAttribute('data-theme') || 'light'
  currentTheme.value = savedTheme
  applyTheme(savedTheme)
})

const applyTheme = (theme: string) => {
  const html = document.querySelector('html')
  if (html) {
    html.setAttribute('data-theme', theme)
    // Also manage the .dark class for Tailwind dark mode if using 'class' strategy
    if (DARK_THEMES.includes(theme)) { 
        html.classList.add('dark') 
    } else {
        html.classList.remove('dark')
    }
    syncThemeColor()
  }
  localStorage.setItem('theme', theme)
  currentTheme.value = theme
}
</script>

<template>
  <ClientOnly>
    <div
      ref="rootRef"
      class="dropdown dropdown-end"
      :class="isOpen ? 'dropdown-open' : 'dropdown-close'"
      @keydown="onKeydown"
      @focusout="onFocusout"
    >
      <button
        ref="triggerRef"
        type="button"
        class="btn btn-ghost btn-square"
        :aria-label="$t('header.theme')"
        aria-haspopup="menu"
        :aria-expanded="isOpen"
        :aria-controls="menuId"
        @click="toggle"
      >
        <Icon name="material-symbols:palette" :size="20" />
      </button>
      <ul
        :id="menuId"
        role="menu"
        tabindex="-1"
        :aria-label="$t('header.theme')"
        class="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow-sm border border-base-200 max-h-96 overflow-y-auto flex-nowrap"
      >
        <li v-for="theme in themes" :key="theme" role="none">
          <button 
              type="button"
              role="menuitemradio"
              tabindex="-1"
              :aria-checked="currentTheme === theme"
              :class="{ 'active': currentTheme === theme }"
              @click="applyTheme(theme)"
          >
              {{ theme.charAt(0).toUpperCase() + theme.slice(1) }}
          </button>
        </li>
      </ul>
    </div>
  </ClientOnly>
</template>
