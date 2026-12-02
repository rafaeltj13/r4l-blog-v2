<script setup lang="ts">
import { FULL_NAME } from "~/utils/cv/data";
import { groupByCompany } from "~/utils/cv/document";
import { resolveCv } from "~/utils/cv/resolve";
import type { CvDocument } from "~/utils/cv/types";

const contentLocale = useContentLocale();

/** The page always shows the full history; downloads never change it. */
const cvDocument = computed<CvDocument>(
    () => resolveCv("all", contentLocale.value).document,
);

const groupedExperience = computed(() =>
    groupByCompany(cvDocument.value.experiences, {
        locale: contentLocale.value,
    }),
);
</script>

<template>
    <div
        class="resume-wrapper w-full max-w-3xl mx-auto bg-white shadow-xl p-6 md:p-10 print:p-0 print:shadow-none print:max-w-none text-slate-800"
    >
        <!-- ===== Header ===== -->
        <header class="mb-6 pb-2 text-center print:mb-3">
            <h2
                class="text-(length:--rs-name) font-bold text-primary tracking-tight leading-tight"
            >
                {{ FULL_NAME }}
            </h2>
            <p class="text-(length:--rs-role) text-slate-700 font-medium mt-1 print:mt-0.5">
                {{ cvDocument.position }}
            </p>

            <!-- Contact: row 1 (location, phone, email) -->
            <div
                class="mt-3 flex flex-wrap sm:flex-nowrap items-center justify-center gap-x-3 gap-y-1 sm:gap-x-2 text-(length:--rs-meta) text-slate-600 *:whitespace-nowrap print:mt-1.5"
            >
                <span>{{ cvDocument.contact.location }}</span>
                <span class="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
                <a
                    :href="'tel:' + cvDocument.contact.phone"
                    class="hover:text-primary transition-colors"
                    >{{ cvDocument.contact.phone }}</a
                >
                <span class="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
                <a
                    :href="'mailto:' + cvDocument.contact.email"
                    class="hover:text-primary transition-colors"
                    >{{ cvDocument.contact.email }}</a
                >
            </div>

            <!-- Contact: row 2 (linkedin, github) -->
            <div
                class="mt-1 flex flex-wrap sm:flex-nowrap items-center justify-center gap-x-3 gap-y-1 sm:gap-x-2 text-(length:--rs-meta) *:whitespace-nowrap print:mt-0.5"
            >
                <a
                    :href="cvDocument.contact.linkedin.url"
                    target="_blank"
                    rel="noopener"
                    class="text-primary hover:underline"
                    >{{ cvDocument.contact.linkedin.label }}</a
                >
                <span class="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
                <a
                    :href="cvDocument.contact.github.url"
                    target="_blank"
                    rel="noopener"
                    class="text-primary hover:underline"
                    >{{ cvDocument.contact.github.label }}</a
                >
            </div>
        </header>

        <!-- ===== Summary ===== -->
        <section class="mb-6 print:mb-3">
            <h2 class="resume-heading">
                {{ $t("resume.summary") }}
            </h2>
            <p class="text-(length:--rs-body) text-slate-700 leading-relaxed">
                {{ cvDocument.summary }}
            </p>
        </section>

        <!-- ===== Skills ===== -->
        <section class="mb-6 print:mb-3">
            <h2 class="resume-heading">
                {{ $t("resume.skills") }}
            </h2>
            <dl
                class="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-x-4 gap-y-1 sm:gap-y-1.5 print:grid-cols-[120px_1fr] print:gap-x-3 print:gap-y-1"
            >
                <template
                    v-for="(items, category) in cvDocument.skills"
                    :key="category"
                >
                    <dt class="text-(length:--rs-body) font-semibold text-slate-900 leading-relaxed mt-1.5 first:mt-0 sm:mt-0">
                        {{ category }}
                    </dt>
                    <dd class="text-(length:--rs-body) text-slate-600 leading-relaxed">
                        {{ items.join(" · ") }}
                    </dd>
                </template>
            </dl>
        </section>

        <!-- ===== Professional Experience ===== -->
        <section class="mb-6 print:mb-3">
            <h2 class="resume-heading">
                {{ $t("resume.professionalExperience") }}
            </h2>

            <div class="space-y-6 print:space-y-2">
                <div
                    v-for="group in groupedExperience"
                    :key="group.name"
                    class="group"
                >
                    <!-- Job Header -->
                    <div class="mb-2 print:mb-1">
                        <div
                            class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-3"
                        >
                            <h3
                                class="font-bold text-slate-900 text-(length:--rs-title) leading-snug"
                            >
                                {{ group.title }}
                                <span class="text-slate-500 font-normal">
                                    @ {{ group.name }}
                                </span>
                            </h3>
                            <span
                                class="text-(length:--rs-meta) font-mono text-slate-500 whitespace-nowrap"
                                >{{ group.period }}</span
                            >
                        </div>
                        <p
                            v-if="group.location"
                            class="text-(length:--rs-meta) text-slate-500 mt-0.5"
                        >
                            {{ group.location }}
                        </p>
                    </div>

                    <!-- Projects List -->
                    <div
                        v-for="(project, idx) in group.items"
                        :key="project.id ?? idx"
                        class="mb-4 last:mb-0 print:mb-1.5"
                    >
                        <p
                            v-if="project.partner"
                            class="text-(length:--rs-body) font-semibold text-slate-800 mb-1 print:mb-0.5"
                        >
                            {{ project.partner }}
                        </p>

                        <ul class="space-y-1 ml-1 print:space-y-0.5">
                            <li
                                v-for="(point, pIdx) in cvDocument.bullets[
                                    project.id
                                ]"
                                :key="pIdx"
                                class="resume-bullet text-slate-700"
                            >
                                <span class="resume-dot"></span>
                                <span>{{ point }}</span>
                            </li>
                        </ul>

                        <div
                            v-if="
                                project.technologies &&
                                project.technologies.length
                            "
                            class="resume-chips"
                        >
                            <span
                                v-for="tech in project.technologies"
                                :key="tech"
                                class="resume-chip"
                            >
                                {{ tech }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- ===== Personal Projects ===== -->
        <section v-if="cvDocument.projects.length" class="mb-6 print:mb-3">
            <h2 class="resume-heading">
                {{ $t("resume.personalProjects") }}
            </h2>
            <div class="space-y-4 print:space-y-1.5">
                <div
                    v-for="project in cvDocument.projects"
                    :key="project.id"
                >
                    <p
                        class="text-(length:--rs-body) font-semibold text-slate-800 mb-1 print:mb-0.5"
                    >
                        {{ project.name }}
                        <span class="font-normal text-slate-500">
                            — {{ project.tagline }}
                        </span>
                    </p>

                    <ul class="space-y-1 ml-1 print:space-y-0.5">
                        <li class="resume-bullet text-slate-700">
                            <span class="resume-dot"></span>
                            <span>{{ project.description }}</span>
                        </li>
                    </ul>

                    <div class="resume-chips">
                        <span
                            v-for="tech in project.technologies"
                            :key="tech"
                            class="resume-chip"
                        >
                            {{ tech }}
                        </span>
                    </div>
                </div>
            </div>
        </section>

        <!-- ===== Education ===== -->
        <section>
            <h2 class="resume-heading">
                {{ $t("resume.education") }}
            </h2>
            <div>
                <div
                    class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-3"
                >
                    <h3
                        class="font-bold text-slate-900 text-(length:--rs-title) leading-snug"
                    >
                        {{ cvDocument.education.institution }}
                    </h3>
                    <span
                        class="text-(length:--rs-meta) font-mono text-slate-500 whitespace-nowrap"
                    >
                        {{ cvDocument.education.period }}
                    </span>
                </div>
                <div class="text-(length:--rs-body) text-slate-700 mt-1 font-medium print:mt-0.5">
                    {{ cvDocument.education.degree }}
                </div>
                <ul class="mt-1 space-y-1 ml-1 print:mt-0.5 print:space-y-0.5">
                    <li
                        v-for="(line, idx) in cvDocument.education.details"
                        :key="idx"
                        class="resume-bullet text-slate-600"
                    >
                        <span class="resume-dot"></span>
                        <span>{{ line }}</span>
                    </li>
                </ul>
            </div>
        </section>
    </div>
</template>

<style scoped>
@page {
    margin: 0;
    size: auto;
}
.resume-wrapper {
    font-family:
        ui-sans-serif,
        system-ui,
        -apple-system,
        BlinkMacSystemFont,
        "Segoe UI",
        Roboto,
        "Helvetica Neue",
        Arial,
        sans-serif;
}

.resume-wrapper {
    --rs-name: 1.5rem;
    --rs-role: 0.9375rem;
    --rs-meta: 0.8125rem;
    --rs-heading: 0.8125rem;
    --rs-title: 1rem;
    --rs-body: 0.875rem;
    --rs-chip: 0.75rem;
    --rs-dot: 6px;
}

@media (min-width: 48rem) {
    .resume-wrapper {
        --rs-name: 1.875rem;
        --rs-role: 1rem;
        --rs-meta: 0.875rem;
        --rs-heading: 0.875rem;
        --rs-title: 1.125rem;
        --rs-body: 0.9375rem;
        --rs-chip: 0.8125rem;
    }
}

.resume-wrapper :is(h1, h2, h3, h4, h5, h6) {
    font-family: inherit;
}

.resume-heading {
    margin-bottom: 0.75rem;
    padding-bottom: 0.375rem;
    border-bottom: 1px solid
        color-mix(in oklab, var(--color-primary) 20%, transparent);
    color: var(--color-primary);
    font-size: var(--rs-heading);
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
}

.resume-bullet {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    font-size: var(--rs-body);
    line-height: 1.6;
}

.resume-dot {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    height: 1lh;
}

.resume-dot::before {
    content: "";
    width: var(--rs-dot);
    height: var(--rs-dot);
    border-radius: 9999px;
    background: var(--color-slate-400);
}

.resume-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
    margin-top: 0.5rem;
    margin-left: calc(0.75rem + var(--rs-dot));
}

.resume-chip {
    display: inline-flex;
    align-items: center;
    padding: 0.125rem 0.375rem;
    border-radius: 0.25rem;
    background: var(--color-slate-100);
    color: var(--color-slate-600);
    font-size: var(--rs-chip);
    font-weight: 500;
}

@media print {
    .resume-wrapper {
        --rs-name: 1.25rem;
        --rs-role: 11px;
        --rs-meta: 10px;
        --rs-heading: 10px;
        --rs-title: 12px;
        --rs-body: 11px;
        --rs-chip: 9px;
        --rs-dot: 4px;
        box-shadow: none;
        max-width: none;
        width: 100%;
    }

    .resume-heading {
        margin-bottom: 0.5rem;
        padding-bottom: 0.25rem;
    }

    .resume-bullet {
        font-size: 10.5px;
        line-height: 1.375;
    }

    .resume-chips {
        gap: 0.125rem;
        margin-top: 0.125rem;
        margin-left: 1rem;
    }

    .resume-chip {
        padding: 0 0.25rem;
    }
}
</style>
