import { useEffect } from "react";

type Meta = { name?: string; property?: string; content: string };

// Client-side replacement for TanStack Start's per-route `head()`: sets the
// document title and upserts meta tags while the page is mounted.
export function usePageMeta(title: string, meta: Meta[] = []) {
  const key = JSON.stringify(meta);
  useEffect(() => {
    document.title = title;
    for (const { name, property, content } of meta) {
      const selector = name ? `meta[name="${name}"]` : `meta[property="${property}"]`;
      let tag = document.head.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement("meta");
        if (name) tag.name = name;
        if (property) tag.setAttribute("property", property);
        document.head.appendChild(tag);
      }
      tag.content = content;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, key]);
}
