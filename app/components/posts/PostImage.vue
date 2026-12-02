<script setup lang="ts">
import type { Post } from "~/utils/postsData";

interface Props {
    post: Post;
    variant?: "thumbnail" | "card" | "hero";
    class?: string;
}

const props = withDefaults(defineProps<Props>(), {
    variant: "card",
    class: "",
});

const img = useImage();

const isHero = computed(() => props.variant === "hero");
const isPortrait = computed(() => props.post.aspectRatio === "9:16");
const src = computed(() => `images/${props.post.image}.jpg`);

const fitClass = computed(() => {
    return isPortrait.value
        ? "object-contain bg-base-200"
        : "object-cover";
});

const sizes = computed(() => {
    switch (props.variant) {
        case "thumbnail":
            return "200px";
        case "card":
            return "xs:100vw md:50vw";
        case "hero":
            return "xs:100vw sm:100vw md:800px";
        default:
            return "xs:100vw";
    }
});

const heroPlaceholder = computed(() =>
    isHero.value
        ? {
              backgroundImage: `url("${img(src.value, { width: 64, quality: 40, blur: 2 })}")`,
              backgroundSize: isPortrait.value ? "contain" : "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
          }
        : undefined,
);

const loading = computed(() => (isHero.value ? "eager" : "lazy"));
</script>

<template>
    <NuxtImg
        :src="src"
        :alt="props.post.title"
        :class="['w-full h-full', fitClass, props.class]"
        :style="heroPlaceholder"
        :sizes="sizes"
        :width="isHero ? 1600 : undefined"
        :height="isHero ? 900 : undefined"
        :fit="isHero ? (isPortrait ? 'inside' : 'outside') : undefined"
        :placeholder="!isHero"
        :loading="loading"
        :fetchpriority="isHero ? 'high' : undefined"
        decoding="async"
    />
</template>
