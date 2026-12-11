export interface NavigationLink {
    label: string;
    to: string;
    icon: string;
}

/**
 * Shared navigation links used across the app header (desktop + mobile).
 * Labels come from i18n so they react to locale switches.
 */
export function useNavigationLinks(): ComputedRef<NavigationLink[]> {
    const { t } = useI18n();
    return computed(() => [
        { label: t("nav.posts"), to: "/posts", icon: "material-symbols:newspaper" },
        { label: t("nav.experience"), to: "/experience", icon: "material-symbols:work" },
        { label: t("nav.projects"), to: "/projects", icon: "material-symbols:folder" },
        { label: t("nav.chat"), to: "/chat", icon: "material-symbols:chat" },
    ]);
}
