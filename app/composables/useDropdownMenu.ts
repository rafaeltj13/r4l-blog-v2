/**
 * Open state, focus and keyboard handling for a daisyUI dropdown used as a
 * menu button: Escape closes and returns focus to the trigger, arrow keys,
 * Home and End move between `[role^="menuitem"]` items, and a click outside
 * or tabbing away closes it.
 */
export function useDropdownMenu() {
  const isOpen = ref(false);
  const rootRef = ref<HTMLElement | null>(null);
  const triggerRef = ref<HTMLButtonElement | null>(null);

  const items = () =>
    Array.from(
      rootRef.value?.querySelectorAll<HTMLElement>('[role^="menuitem"]') ?? [],
    );

  const focusItem = (index: number) => {
    const list = items();
    if (list.length) list[(index + list.length) % list.length]?.focus();
  };

  async function open() {
    isOpen.value = true;
    await nextTick();
    const checked = items().findIndex(
      (item) => item.getAttribute("aria-checked") === "true",
    );
    focusItem(Math.max(checked, 0));
  }

  function close(returnFocus = false) {
    isOpen.value = false;
    if (returnFocus) triggerRef.value?.focus();
  }

  function toggle() {
    if (isOpen.value) close();
    else open();
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      if (!isOpen.value) return;
      event.preventDefault();
      close(true);
      return;
    }
    if (event.target === triggerRef.value) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        open();
      }
      return;
    }
    const list = items();
    const index = list.indexOf(event.target as HTMLElement);
    if (index === -1) return;
    if (event.key === "Tab") {
      close();
      return;
    }
    const next = {
      ArrowDown: index + 1,
      ArrowUp: index - 1,
      Home: 0,
      End: list.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    focusItem(next);
  }

  function onFocusout(event: FocusEvent) {
    const next = event.relatedTarget as Node | null;
    if (next && !rootRef.value?.contains(next)) close();
  }

  const onPointerdown = (event: PointerEvent) => {
    if (!rootRef.value?.contains(event.target as Node)) close();
  };

  watch(isOpen, (value) => {
    if (value) document.addEventListener("pointerdown", onPointerdown);
    else document.removeEventListener("pointerdown", onPointerdown);
  });

  onBeforeUnmount(() =>
    document.removeEventListener("pointerdown", onPointerdown),
  );

  return { isOpen, rootRef, triggerRef, open, close, toggle, onKeydown, onFocusout };
}
