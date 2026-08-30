import { useEffect } from "react";

type DocumentMetaOptions = {
    title: string;
    description?: string;
    noindex?: boolean;
};

/** Keeps the document title/description/robots meta in sync with the active route. */
export function useDocumentMeta({ title, description, noindex = false }: DocumentMetaOptions) {
    useEffect(() => {
        document.title = title;

        if (description) {
            document
                .querySelector('meta[name="description"]')
                ?.setAttribute("content", description);
        }

        const robotsMeta = document.querySelector('meta[name="robots"]');
        const previousRobots = robotsMeta?.getAttribute("content") ?? "index, follow";

        if (robotsMeta && noindex) {
            robotsMeta.setAttribute("content", "noindex, nofollow");
        }

        return () => {
            if (robotsMeta && noindex) {
                robotsMeta.setAttribute("content", previousRobots);
            }
        };
    }, [title, description, noindex]);
}
