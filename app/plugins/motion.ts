import type { ObjectDirective } from "vue";

/**
 * SSR renders motion targets with `data-motion` instead of an inline
 * `opacity:0`, so pages stay visible without JavaScript. The head init script
 * hides them through `html.motion-pending` until the app mounts, which keeps
 * the entrance animation unchanged. Reduced motion skips the animations.
 */
export default defineNuxtPlugin({
  name: "motion-ssr",
  enforce: "post",
  setup(nuxtApp) {
    const directives = Object.entries(nuxtApp.vueApp._context.directives)
      .filter(([name]) => name.startsWith("motion"))
      .map(([, directive]) => directive as ObjectDirective);

    if (import.meta.server) {
      for (const directive of directives) {
        directive.getSSRProps = () => ({ "data-motion": "" });
      }
      return;
    }

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const directive of directives) {
        delete directive.created;
        delete directive.mounted;
      }
    } else {
      const revealedEarly = () =>
        nuxtApp.isHydrating &&
        document.documentElement.classList.contains("motion-revealed");
      for (const directive of directives) {
        const { created } = directive;
        if (!created) continue;
        directive.created = (...args) => {
          if (!revealedEarly()) created(...args);
        };
      }
    }

    nuxtApp.hook("app:mounted", () => {
      document.documentElement.classList.remove("motion-pending");
    });
  },
});
