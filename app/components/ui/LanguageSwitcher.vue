<script setup lang="ts">
/**
 * LanguageSwitcher component
 * Dropdown to switch between English (default) and Brazilian Portuguese.
 * Only UI chrome is translated — blog post content stays in its source language.
 */
const { locales, locale, setLocale, t } = useI18n();

const shortLabel = (code: string) => (code === "pt-BR" ? "PT" : "EN");

const localeOptions = computed(() =>
    locales.value.map((item) =>
        typeof item === "string"
            ? { code: item, name: shortLabel(item) }
            : { code: item.code, name: item.name ?? shortLabel(item.code) },
    ),
);

const currentShortLabel = computed(() => shortLabel(locale.value));

const menuId = useId();
const { isOpen, rootRef, triggerRef, close, toggle, onKeydown, onFocusout } =
    useDropdownMenu();

const selectLocale = async (code: typeof locale.value) => {
    close(true);
    await setLocale(code);
};
</script>

<template>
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
            class="btn btn-ghost btn-square relative"
            :aria-label="t('header.language')"
            :title="t('header.language')"
            aria-haspopup="menu"
            :aria-expanded="isOpen"
            :aria-controls="menuId"
            @click="toggle"
        >
            <Icon name="material-symbols:language" :size="20" />
            <span
                class="absolute bottom-1 right-1 rounded bg-base-200 px-1 text-[9px] font-bold leading-tight"
                aria-hidden="true"
                >{{ currentShortLabel }}</span
            >
        </button>
        <ul
            :id="menuId"
            role="menu"
            :aria-label="t('header.language')"
            class="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm border border-base-200"
        >
            <li v-for="option in localeOptions" :key="option.code" role="none">
                <button
                    type="button"
                    role="menuitemradio"
                    tabindex="-1"
                    class="flex items-center justify-between"
                    :class="{ active: locale === option.code }"
                    :aria-checked="locale === option.code"
                    @click="selectLocale(option.code)"
                >
                    <span>{{ option.name }}</span>
                    <Icon
                        v-if="locale === option.code"
                        name="material-symbols:check"
                        :size="16"
                    />
                </button>
            </li>
        </ul>
    </div>
</template>
