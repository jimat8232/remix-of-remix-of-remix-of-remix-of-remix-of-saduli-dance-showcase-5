import { useEffect } from "react";

const SITE_NAME = "Nempo Organizer";
const DEFAULT_OG_SITE_NAME = "Nempo Garut";
const DEFAULT_THEME_COLOR = "#0A4EBD";
const BASE_URL = "https://nempo.id";
const DEFAULT_OG_IMAGE = `${BASE_URL}/opengraph.jpg`;

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  path?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  siteName?: string;
  author?: string;
  themeColor?: string;
}

export function SEO({
  title,
  description = "Nempo Organizer Garut — event organizer, wedding organizer, undangan digital, desain, sosmed, talent, dan produk custom.",
  keywords,
  image,
  path = "/",
  type = "website",
  noIndex = false,
  siteName = SITE_NAME,
  author,
  themeColor,
}: SEOProps) {
  const isDefaultSite = siteName === SITE_NAME;
  const fullTitle = title
    ? title.toLowerCase().includes(siteName.toLowerCase())
      ? title
      : `${title} — ${siteName}`
    : `${siteName} — Event, Wedding & Jasa Kreatif Garut`;
  const resolvedOrigin = !isDefaultSite && typeof window !== "undefined" ? window.location.origin : BASE_URL;
  const canonical = `${resolvedOrigin}${path}`;
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${resolvedOrigin}${image}`
    : isDefaultSite
      ? DEFAULT_OG_IMAGE
      : undefined;
  const resolvedSiteName = isDefaultSite ? DEFAULT_OG_SITE_NAME : siteName;
  const resolvedAuthor = author ?? resolvedSiteName;
  const resolvedThemeColor = themeColor ?? (isDefaultSite ? DEFAULT_THEME_COLOR : undefined);

  useEffect(() => {
    document.title = fullTitle;
    const set = (attr: string, key: string, val: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = val;
    };
    const remove = (attr: string, key: string) => {
      document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
    };
    set("name", "description", description);
    if (keywords) set("name", "keywords", keywords);
    set("name", "robots", noIndex ? "noindex, nofollow" : "index, follow");
    set("name", "author", resolvedAuthor);
    if (resolvedThemeColor) set("name", "theme-color", resolvedThemeColor);
    set("property", "og:site_name", resolvedSiteName);
    set("property", "og:title", fullTitle);
    set("property", "og:description", description);
    set("property", "og:url", canonical);
    set("property", "og:type", type);
    set("name", "twitter:card", "summary_large_image");
    set("name", "twitter:title", fullTitle);
    set("name", "twitter:description", description);
    if (ogImage) {
      set("property", "og:image", ogImage);
      set("name", "twitter:image", ogImage);
    } else {
      remove("property", "og:image");
      remove("name", "twitter:image");
    }
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical;
  }, [fullTitle, description, keywords, noIndex, canonical, type, ogImage, resolvedAuthor, resolvedSiteName, resolvedThemeColor]);
  return null;
}
