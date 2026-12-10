// Compatibility re-export. The single source of truth for locales and routing
// lives in `i18n/routing.ts` + `i18n/navigation.ts`; do not redefine it here.
export {
    Link,
    redirect,
    usePathname,
    useRouter,
    getPathname,
} from "@/i18n/navigation";
