<script setup lang="ts">
import { exportCv, type CvSectionLabels } from "~/utils/cv/export";
import { resolveCv } from "~/utils/cv/resolve";
import type { CvPresetId, CvSelection } from "~/utils/cv/types";
import { useTailoredCv } from "~/composables/useTailoredCv";

/**
 * Floating "Download CV" button + dialog: the two Presets and the Tailored
 * CV form. The only caller of CV Export; the page CV never changes.
 */
const { dialogRef, open, close } = useDialog();
const { t } = useI18n();
const contentLocale = useContentLocale();
const titleId = useId();
const jobDescriptionId = useId();

const {
    jobDescription,
    isGenerating,
    optimizeError,
    tailoredSelection,
    generateTailoredSelection,
    cancelTailored,
    resetTailored,
} = useTailoredCv();

let dialogSession = 0;

type DownloadId = Exclude<CvPresetId, "all"> | "tailored";
const exporting = ref<DownloadId | null>(null);
const exportError = ref<string | null>(null);
const busy = computed(() => exporting.value !== null || isGenerating.value);

const sectionLabels = (): CvSectionLabels => ({
    summary: t("resume.summary"),
    skills: t("resume.skills"),
    professionalExperience: t("resume.professionalExperience"),
    personalProjects: t("resume.personalProjects"),
    education: t("resume.education"),
});

const download = async (
    id: DownloadId,
    choice: Exclude<CvPresetId, "all"> | CvSelection,
): Promise<boolean> => {
    exporting.value = id;
    exportError.value = null;
    try {
        const { document, filename } = resolveCv(choice, contentLocale.value);
        await exportCv(document, filename, sectionLabels());
        return true;
    } catch (err: unknown) {
        console.error("CV export error:", err);
        exportError.value = t("resume.exportError");
        return false;
    } finally {
        exporting.value = null;
    }
};

const downloadPreset = async (id: Exclude<CvPresetId, "all">) => {
    if (await download(id, id)) close();
};

/** Generate once, then keep the result so "Download again" is free. */
const downloadTailored = async () => {
    const session = dialogSession;
    const description = jobDescription.value.trim();
    const selection =
        tailoredSelection.value ?? (await generateTailoredSelection());
    const stillOpen =
        session === dialogSession &&
        dialogRef.value?.open === true &&
        jobDescription.value.trim() === description;
    if (selection && stillOpen) await download("tailored", selection);
};

const onDismiss = () => {
    dialogSession++;
    cancelTailored();
};

// Native close covers the X button, Esc, and close(): drop the result then.
const onDialogClose = () => {
    dialogSession++;
    resetTailored();
    exportError.value = null;
};
</script>

<template>
    <ClientOnly>
        <Teleport to="body">
            <Transition
                appear
                enter-active-class="transition ease-out duration-300"
                enter-from-class="opacity-0 translate-y-4"
                enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition ease-in duration-200"
                leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 translate-y-4"
            >
                <!-- Floating on every size; tooltip is desktop-only because
                     touch taps leave it stuck open. -->
                <div
                    class="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-100 lg:bottom-8 lg:right-8 print:hidden"
                >
                    <button
                        type="button"
                        :data-tip="$t('resume.downloadCv')"
                        :aria-label="$t('resume.downloadCv')"
                        aria-haspopup="dialog"
                        class="btn btn-circle btn-lg inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-content border-none shadow-xl lg:tooltip lg:tooltip-left"
                        @click="open()"
                    >
                        <Icon name="material-symbols:download" :size="24" class="block shrink-0" aria-hidden="true" />
                    </button>
                </div>
            </Transition>
            <dialog
                ref="dialogRef"
                class="modal"
                :aria-labelledby="titleId"
                @cancel="onDismiss"
                @close="onDialogClose"
            >
                <div class="modal-box max-w-md">
                    <div class="flex items-center justify-between gap-3 mb-4">
                        <div class="flex items-center gap-2 min-w-0">
                            <Icon
                                name="material-symbols:download"
                                :size="24"
                                class="block shrink-0 text-primary"
                                aria-hidden="true"
                            />
                            <h3 :id="titleId" class="font-bold text-lg leading-none truncate">
                                {{ $t("resume.downloadCv") }}
                            </h3>
                        </div>
                        <form method="dialog" class="shrink-0" @submit="onDismiss">
                            <button
                                class="btn btn-ghost btn-sm btn-circle inline-flex items-center justify-center"
                                :aria-label="$t('common.close')"
                            >
                                <Icon name="material-symbols:close" :size="24" class="block shrink-0" aria-hidden="true" />
                            </button>
                        </form>
                    </div>
                    <div
                        class="w-full gap-2 flex flex-col justify-center items-center"
                    >
                        <button
                            class="btn btn-outline btn-block btn-primary"
                            :disabled="busy"
                            @click="downloadPreset('front')"
                        >
                            <span
                                v-if="exporting === 'front'"
                                class="loading loading-spinner loading-xs"
                            ></span>
                            {{ $t("resume.frontendCv") }}
                        </button>
                        <button
                            class="btn btn-outline btn-block btn-primary"
                            :disabled="busy"
                            @click="downloadPreset('full')"
                        >
                            <span
                                v-if="exporting === 'full'"
                                class="loading loading-spinner loading-xs"
                            ></span>
                            {{ $t("resume.fullstackCv") }}
                        </button>
                    </div>

                    <div class="divider text-xs text-base-content/60">{{ $t("resume.or") }}</div>

                    <div class="w-full space-y-3">
                        <div class="text-sm font-medium text-base-content/80">
                            {{ $t("resume.tailoredTitle") }}
                        </div>

                        <label :for="jobDescriptionId" class="sr-only">
                            {{ $t("resume.jobDescriptionLabel") }}
                        </label>
                        <textarea
                            :id="jobDescriptionId"
                            v-model="jobDescription"
                            class="textarea textarea-bordered w-full text-sm"
                            rows="4"
                            :placeholder="$t('resume.tailoredPlaceholder')"
                        ></textarea>

                        <div
                            v-if="tailoredSelection"
                            class="rounded-box border border-base-300 p-3 space-y-1"
                        >
                            <div class="text-xs text-base-content/60">
                                {{ $t("resume.tailoredAs") }}
                            </div>
                            <div class="text-sm font-semibold">
                                {{ tailoredSelection.position }}
                            </div>
                            <p class="text-xs text-base-content/70 line-clamp-3">
                                {{ tailoredSelection.summary }}
                            </p>
                        </div>

                        <button
                            class="btn btn-primary btn-block"
                            :disabled="!jobDescription.trim() || busy"
                            @click="downloadTailored()"
                        >
                            <span
                                v-if="isGenerating || exporting === 'tailored'"
                                class="loading loading-spinner loading-xs"
                            ></span>
                            <Icon
                                v-else
                                :name="tailoredSelection ? 'material-symbols:download' : 'material-symbols:smart-toy'"
                                :size="20"
                                class="mr-1 block shrink-0"
                                aria-hidden="true"
                            />
                            {{
                                isGenerating
                                    ? $t("resume.generating")
                                    : tailoredSelection
                                      ? $t("resume.downloadAgain")
                                      : $t("resume.generateTailored")
                            }}
                        </button>

                        <p
                            v-if="optimizeError || exportError"
                            class="text-error text-xs text-center"
                        >
                            {{ optimizeError ?? exportError }}
                        </p>
                    </div>
                </div>
            </dialog>
        </Teleport>
    </ClientOnly>
</template>
