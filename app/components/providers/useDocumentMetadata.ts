"use client";

import { useEffect } from "react";

type DocumentMetadata = {
  title: string;
  description?: string;
  /** Localized site name for `og:site_name` and `application-name`. */
  siteName?: string;
  /** Open Graph locale such as `fa_IR`, `en_US` or `ar_AE`. */
  locale?: string;
  /** Localized alt text for the Open Graph image. */
  imageAlt?: string;
};

/** Updates every existing `<meta>` matching the selector; never adds or removes nodes. */
function setMetaContent(selector: string, value: string) {
  const metas = document.querySelectorAll<HTMLMetaElement>(selector);

  for (const meta of metas) {
    if (meta.getAttribute("content") !== value) {
      meta.setAttribute("content", value);
    }
  }
}

/**
 * Keeps `document.title`, the meta description and the social/SEO tags
 * (Open Graph, Twitter, application name) in sync with the currently selected
 * language.
 *
 * Next.js commits the statically rendered `<title>`/meta tags during hydration
 * (the metadata segment can resolve after client effects have already run), so
 * setting them once in an effect is not enough: they get reset to the server
 * language. We watch `<head>` and re-apply the desired values whenever the
 * framework commits its own metadata.
 *
 * Important: React 19 hoists `<title>`/`<meta>` rendered by Next.js into
 * `<head>` and keeps a reference to those exact DOM nodes (HostHoistable
 * fibers). Removing one of those nodes behind React's back leaves the fiber
 * pointing at a detached node, and a later navigation/unmount crashes with
 * `Cannot read properties of null (reading 'removeChild')`. So this hook only
 * ever updates attributes/text of existing head nodes and never removes them.
 */
export function useDocumentMetadata({
  title,
  description,
  siteName,
  locale,
  imageAlt,
}: DocumentMetadata) {
  useEffect(() => {
    const apply = () => {
      if (title && document.title !== title) {
        document.title = title;
      }

      if (title) {
        setMetaContent('meta[property="og:title"]', title);
        setMetaContent('meta[name="twitter:title"]', title);
      }

      if (description) {
        const descriptions = document.querySelectorAll<HTMLMetaElement>(
          'meta[name="description"]',
        );

        if (descriptions.length === 0) {
          // Only add a tag when Next.js has not rendered one. A tag created here
          // is never removed, so it cannot invalidate React's fiber references.
          const meta = document.createElement("meta");
          meta.setAttribute("name", "description");
          meta.setAttribute("content", description);
          document.head.appendChild(meta);
        } else {
          // Next.js may leave more than one description tag in `<head>` (its own
          // SSR-language tag plus one from a client metadata update). Update all
          // of them instead of pruning duplicates, which would detach React-owned
          // nodes and trigger the removeChild crash.
          setMetaContent('meta[name="description"]', description);
        }

        setMetaContent('meta[property="og:description"]', description);
        setMetaContent('meta[name="twitter:description"]', description);
      }

      if (siteName) {
        setMetaContent('meta[property="og:site_name"]', siteName);
        setMetaContent('meta[name="application-name"]', siteName);
      }

      if (locale) {
        setMetaContent('meta[property="og:locale"]', locale);
      }

      if (imageAlt) {
        setMetaContent('meta[property="og:image:alt"]', imageAlt);
      }
    };

    apply();

    const observer = new MutationObserver(apply);
    observer.observe(document.head, {
      attributes: true,
      attributeFilter: ["content"],
      childList: true,
      characterData: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [title, description, siteName, locale, imageAlt]);
}
