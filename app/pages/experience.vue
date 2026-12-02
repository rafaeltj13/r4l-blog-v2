<script setup lang="ts">
const { t } = useI18n();

const localizedExperiences = useLocalizedExperiences();
const experienceData = localizedExperiences;

useHead({
    title: () => t("seo.experience"),
});

const route = useRoute();
const router = useRouter();

const validTabs = ["projects", "resume"];

// Get initial tab from URL query param or default to 'projects'
const getTabFromQuery = (): string => {
    const tabParam = route.query.tab as string | undefined;
    if (tabParam && validTabs.includes(tabParam)) {
        return tabParam;
    }
    return "resume";
};

// Initialize tab from query param (works on both server and client)
const activeTab = useState("experience-active-tab", () => getTabFromQuery());

// Sync URL query param when tab changes
watch(activeTab, (newTab) => {
    router.replace({ query: { ...route.query, tab: newTab } });
});

// Sync state with URL on navigation (handles browser back/forward)
watch(
    () => route.query.tab,
    (newTabQuery) => {
        const newTab = (newTabQuery as string) || "projects";
        if (validTabs.includes(newTab) && activeTab.value !== newTab) {
            activeTab.value = newTab;
        }
    },
);

const tabs = computed(() => [
    { label: t("experience.tabs.resume"), value: "resume" },
    { label: t("experience.tabs.projects"), value: "projects" },
]);
</script>

<template>
    <div class="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div v-motion-slide-left suppressHydrationWarning class="mb-12">
            <h1 class="font-accent text-4xl font-normal text-base-content mb-8">
                {{ $t("experience.title") }}
            </h1>

            <div class="w-fit">
                <UiAppTabs id="experience" v-model="activeTab" :tabs="tabs" />
            </div>
        </div>

        <!-- Projects Content -->
        <div
            v-if="activeTab === 'projects'"
            id="experience-panel-projects"
            v-motion-slide-bottom
            suppressHydrationWarning
            role="tabpanel"
            tabindex="0"
            aria-labelledby="experience-tab-projects"
            class="rounded-box focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
            <ul
                class="timeline timeline-snap-icon timeline-compact timeline-vertical"
            >
                <ExperienceItem
                    v-for="(item, index) in experienceData"
                    :key="index"
                    :experience="item"
                    timeline
                    :is-first="index === 0"
                    :is-last="index === experienceData.length - 1"
                />
            </ul>
        </div>

        <!-- Resume Content -->
        <div
            v-else
            id="experience-panel-resume"
            v-motion-slide-bottom
            suppressHydrationWarning
            role="tabpanel"
            tabindex="0"
            aria-labelledby="experience-tab-resume"
            class="rounded-box focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
            <CvDownloadDialog />
            <Resume />
        </div>
    </div>
</template>
