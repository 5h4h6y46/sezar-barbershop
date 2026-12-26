"use client";

import { useEffect } from "react";

type DocumentMetadata = {
  title: string;
  description?: string;
};

/**
 * Keeps `document.title` and the meta description in sync with the currently
 * selected language.
 *
 * Next.js commits the statically rendered `<title>`/meta tags during hydration
 * (the metadata segment can resolve after client effects have already run), so
 * setting them once in an effect is not enough: they get reset to the server
 * language. We watch `<head>` and re-apply the desired values whenever the
 * framework commits its own metadata.
 */
export function useDocumentMetadata({ title, description }: DocumentMetadata) {
  useEffect(() => {
    const apply = () => {
      if (title && document.title !== title) {
        document.title = title;
      }

      if (!description) return;

      const metas = document.querySelectorAll<HTMLMetaElement>(
        'meta[name="description"]',
      );

      if (metas.length === 0) {
        const meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        meta.setAttribute("content", description);
        document.head.appendChild(meta);
        return;
      }

      for (const meta of metas) {
        if (meta.getAttribute("content") !== description) {
          meta.setAttribute("content", description);
        }
      }

      // Next.js may commit its own SSR-language description tag after we
      // already updated the original one, leaving a duplicate behind.
      for (let index = metas.length - 1; index > 0; index -= 1) {
        metas[index].remove();
      }
    };

    apply();

    const observer = new MutationObserver(apply);
    observer.observe(document.head, {
      childList: true,
      characterData: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [title, description]);
}
