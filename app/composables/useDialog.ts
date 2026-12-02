import { ref, type Ref } from "vue";

export interface UseDialogReturn {
  /** Template ref to bind to the underlying `<dialog>` element. */
  dialogRef: Ref<HTMLDialogElement | null>;
  /** Whether the dialog is currently open. Tracked manually since native
   *  dialogs don't expose a reactive `open` getter Vue can watch. */
  isOpen: Ref<boolean>;
  /** Open the dialog as a modal, remembering the element that opened it
   *  so focus returns there when the dialog closes. */
  open: () => void;
  /** Close the dialog if it's currently open. Safe to call when closed. */
  close: () => void;
}

/**
 * Thin wrapper around the native `<dialog>` element API.
 *
 * Standardizes the open/close lifecycle used by every modal in the app:
 *   - returns focus to the element that opened the dialog once it closes
 *     (X button, Esc, backdrop or `close()`),
 *   - exposes `isOpen` as a reactive ref so templates can branch on it,
 *   - guards `close()` against being called on an already-closed dialog.
 *
 * @example
 *   const { dialogRef, open, close } = useDialog();
 *   defineExpose({ open, close });
 *   // template: <dialog ref="dialogRef">…</dialog>
 */
export function useDialog(): UseDialogReturn {
  const dialogRef = ref<HTMLDialogElement | null>(null);
  const isOpen = ref(false);
  let opener: HTMLElement | null = null;

  function restoreFocus() {
    isOpen.value = false;
    if (opener?.isConnected) opener.focus({ preventScroll: true });
    opener = null;
  }

  function open() {
    const dialog = dialogRef.value;
    if (!dialog) return;
    if (dialog.open) {
      isOpen.value = true;
      return;
    }
    opener =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    dialog.addEventListener("close", restoreFocus, { once: true });
    dialog.showModal();
    isOpen.value = true;
  }

  function close() {
    const dialog = dialogRef.value;
    if (!dialog) {
      isOpen.value = false;
      return;
    }
    if (dialog.open) {
      dialog.close();
    }
    isOpen.value = false;
  }

  return { dialogRef, isOpen, open, close };
}
