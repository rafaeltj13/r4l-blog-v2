<script setup lang="ts">
/**
 * TheHeader component
 * Handles scroll state and displays navigation, logo, and actions.
 */
const isScrolled = ref(false);
const navigationLinks = useNavigationLinks();
const { dialogRef, open, close } = useDialog();
const menuTitleId = useId();

function handleNavClick() {
    close();
}

onMounted(() => {
    const handleScroll = () => {
        isScrolled.value = window.scrollY > 10;
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    onUnmounted(() => {
        window.removeEventListener("scroll", handleScroll);
    });
});
</script>

<template>
    <header
        v-motion-fade
        suppressHydrationWarning
        class="sticky top-0 z-50 w-full border-b transition-all duration-300"
        :class="[
            isScrolled
                ? 'bg-base-100/80 backdrop-blur supports-backdrop-filter:bg-base-100/60 border-base-200/40'
                : 'bg-transparent border-transparent',
        ]"
    >
        <div
            class="container mx-auto flex h-14 items-center justify-between max-w-7xl px-4 md:px-8"
        >
            <!-- Left: Mobile menu + Logo -->
            <div class="flex flex-1 items-center justify-start gap-2">
                <button
                    type="button"
                    class="btn btn-ghost btn-square md:hidden"
                    :aria-label="$t('header.openMenu')"
                    @click="open"
                >
                    <Icon name="material-symbols:menu" :size="20" />
                </button>

                <NuxtLink to="/" class="group flex items-center space-x-2" :aria-label="$t('header.homeLink')">
                    <img src="/images/logo.svg" alt="" width="57" height="40" class="h-10 w-auto transition-transform duration-300 group-hover:scale-110" />
                    <span
                        class="font-brand hidden sm:flex items-center transition-colors duration-300"
                    >
                        <span
                            class="text-base-content transition-colors duration-300 group-hover:text-primary"
                            >.</span
                        >
                        <span
                            class="text-primary transition-colors duration-300 group-hover:text-base-content"
                            >blog</span
                        >
                    </span>
                </NuxtLink>
            </div>

            <!-- Center: Navigation -->
            <div class="hidden md:flex flex-1 justify-center">
                <nav class="flex items-center gap-4 text-sm font-medium" :aria-label="$t('header.mainNav')">
                    <NuxtLink
                        v-for="link in navigationLinks"
                        :key="link.to"
                        :to="link.to"
                        class="font-title font-semibold uppercase tracking-wider transition-colors hover:text-primary text-base-content/60"
                        active-class="text-primary"
                        >{{ link.label }}</NuxtLink
                    >
                </nav>
            </div>

            <!-- Right: Social Icons, Language Switcher & Theme Toggle -->
            <div class="flex flex-1 items-center justify-end space-x-2">
                <UiAppSocialIcons class="hidden sm:flex" />
                <UiLanguageSwitcher />
                <UiThemeToggle />
            </div>
        </div>
    </header>

    <!-- Mobile navigation modal (bottom sheet) -->
    <dialog ref="dialogRef" class="modal modal-bottom" :aria-labelledby="menuTitleId">
            <div class="modal-box relative p-0 rounded-t-2xl">
                <h2 :id="menuTitleId" class="sr-only">{{ $t("header.menu") }}</h2>
                <nav class="flex flex-col p-4" :aria-label="$t('header.mainNav')">
                    <NuxtLink
                        v-for="link in navigationLinks"
                        :key="link.to"
                        :to="link.to"
                        class="font-title flex items-center gap-3 py-3 text-lg font-semibold uppercase tracking-wider transition-colors hover:text-primary text-base-content/60"
                        active-class="text-primary"
                        @click="handleNavClick"
                    >
                        <Icon :name="link.icon" :size="20" />
                        {{ link.label }}
                    </NuxtLink>
                </nav>
                <UiAppSocialIcons variant="text" class="mx-4 mb-2 sm:hidden" />
                <button
                    type="button"
                    class="btn btn-ghost btn-sm btn-circle absolute right-3 top-3"
                    :aria-label="$t('common.close')"
                    @click="close"
                >
                    <Icon name="material-symbols:close" :size="20" />
                </button>
            </div>
        <form method="dialog" class="modal-backdrop">
            <button @click="close">{{ $t("header.close") }}</button>
        </form>
    </dialog>
</template>
