<template>
  <div>
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[100] focus:rounded-box focus:bg-base-100 focus:px-4 focus:py-2 focus:text-base-content focus:shadow-lg focus:outline-2 focus:outline-primary"
      >{{ $t("common.skipToContent") }}</a
    >
    <UiTheHeader />
    <main id="main-content" tabindex="-1" class="scroll-mt-[calc(3.5rem+1px)] focus:outline-none">
      <slot />
    </main>
  </div>
</template>
