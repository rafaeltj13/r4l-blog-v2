import type { CvDocument } from "../types";

export const BASE_FONT_SIZE = 9;
const MIN_FONT_SIZE = 8;
const FONT_STEP = 0.25;
const MIN_EXPERIENCES = 2;
const MIN_BULLETS = 2;

/** Pages a document renders to at a given body font size. */
export type PageCounter = (
  document: CvDocument,
  fontSize: number,
) => Promise<number>;

export interface FittedCv {
  document: CvDocument;
  fontSize: number;
}

/**
 * One-page fit: trim the CV Document in small steps until it renders to one
 * page, falling back to smaller type, then allow a second page.
 *
 * Trim order, least relevant first (experiences and projects are ordered
 * most to least relevant):
 *   1. last bullet of the last experience with more than 2 bullets
 *   2. the last low-priority experience (`lowPriority`), never below 2
 *   -- smaller type (down to 8pt) is tried here, so projects are kept --
 *   3. personal projects, last first
 *   4. the last experience, never below 2
 *
 * Trimming only ever shortens the document, so the trim sequence is
 * monotonic and binary-searched: ~5 renders instead of one per step.
 * The first fitting step can be a big one (a whole experience), so
 * `refill` then puts smaller trimmed items back while the page still fits.
 */
export async function fitToOnePage(
  document: CvDocument,
  countPages: PageCounter,
): Promise<FittedCv> {
  const candidates = [document];
  for (let next = trimOnce(document); next; next = trimOnce(next)) {
    candidates.push(next);
  }

  const fits = async (doc: CvDocument, fontSize: number) =>
    (await countPages(doc, fontSize)) <= 1;

  if (await fits(document, BASE_FONT_SIZE)) {
    return { document, fontSize: BASE_FONT_SIZE };
  }

  // Last candidate that still has every project (steps 1-2 only).
  const keepsProjects = candidates.findLastIndex(
    (c) => c.projects.length === document.projects.length,
  );

  // Binary search candidates[from..to] at base size, given that
  // candidates[from] overflows and candidates[to] fits.
  const searchAndRefill = async (from: number, to: number) => {
    let lo = from;
    let hi = to;
    while (hi - lo > 1) {
      const mid = Math.floor((lo + hi) / 2);
      if (await fits(candidates[mid]!, BASE_FONT_SIZE)) hi = mid;
      else lo = mid;
    }
    const fitted = await refill(document, candidates[hi]!, (doc) =>
      fits(doc, BASE_FONT_SIZE),
    );
    return { document: fitted, fontSize: BASE_FONT_SIZE };
  };

  const withProjects = candidates[keepsProjects]!;
  if (await fits(withProjects, BASE_FONT_SIZE)) {
    return searchAndRefill(0, keepsProjects);
  }
  const smaller = await smallestFittingFont(withProjects, fits);
  if (smaller !== null) return { document: withProjects, fontSize: smaller };

  const smallest = candidates[candidates.length - 1]!;
  if (await fits(smallest, BASE_FONT_SIZE)) {
    return searchAndRefill(keepsProjects, candidates.length - 1);
  }
  const fontSize = await smallestFittingFont(smallest, fits);
  // Nothing fits on one page: keep the minimum font and spill onto page 2.
  return { document: smallest, fontSize: fontSize ?? MIN_FONT_SIZE };
}

/** Largest font below base at which `document` fits, or null. */
async function smallestFittingFont(
  document: CvDocument,
  fits: (document: CvDocument, fontSize: number) => Promise<boolean>,
): Promise<number | null> {
  for (
    let fontSize = BASE_FONT_SIZE - FONT_STEP;
    fontSize >= MIN_FONT_SIZE;
    fontSize -= FONT_STEP
  ) {
    if (await fits(document, fontSize)) return fontSize;
  }
  return null;
}

/** Renders `refill` may spend; each is one pdfmake layout. */
const MAX_REFILL_ATTEMPTS = 8;

/**
 * Restore trimmed projects, then trimmed bullets of the most relevant
 * remaining experiences, keeping each only if the page still fits.
 * Dropped experiences stay dropped.
 */
async function refill(
  original: CvDocument,
  fitted: CvDocument,
  fits: (document: CvDocument) => Promise<boolean>,
): Promise<CvDocument> {
  let current = fitted;
  let attempts = 0;
  const tryKeep = async (next: CvDocument) => {
    attempts++;
    if (!(await fits(next))) return false;
    current = next;
    return true;
  };

  while (
    attempts < MAX_REFILL_ATTEMPTS &&
    current.projects.length < original.projects.length
  ) {
    const restored = {
      ...current,
      projects: original.projects.slice(0, current.projects.length + 1),
    };
    if (!(await tryKeep(restored))) break;
  }

  for (const experience of current.experiences) {
    const all = original.bullets[experience.id] ?? [];
    while (attempts < MAX_REFILL_ATTEMPTS) {
      const shown = current.bullets[experience.id]?.length ?? 0;
      if (shown >= all.length) break;
      const restored = {
        ...current,
        bullets: { ...current.bullets, [experience.id]: all.slice(0, shown + 1) },
      };
      if (!(await tryKeep(restored))) break;
    }
  }

  return current;
}

/** One trim step, or null when nothing more may be removed. */
function trimOnce(document: CvDocument): CvDocument | null {
  for (let i = document.experiences.length - 1; i >= 0; i--) {
    const id = document.experiences[i]!.id;
    const list = document.bullets[id] ?? [];
    if (list.length > MIN_BULLETS) {
      return {
        ...document,
        bullets: { ...document.bullets, [id]: list.slice(0, -1) },
      };
    }
  }

  if (document.experiences.length > MIN_EXPERIENCES) {
    const index = document.experiences.findLastIndex((e) => e.lowPriority);
    if (index >= 0) return dropExperience(document, index);
  }

  if (document.projects.length > 0) {
    return { ...document, projects: document.projects.slice(0, -1) };
  }

  if (document.experiences.length > MIN_EXPERIENCES) {
    return dropExperience(document, document.experiences.length - 1);
  }

  return null;
}

function dropExperience(document: CvDocument, index: number): CvDocument {
  const dropped = document.experiences[index]!;
  const bullets = Object.fromEntries(
    Object.entries(document.bullets).filter(([id]) => id !== dropped.id),
  );
  return {
    ...document,
    experiences: document.experiences.filter((_, i) => i !== index),
    bullets,
  };
}
