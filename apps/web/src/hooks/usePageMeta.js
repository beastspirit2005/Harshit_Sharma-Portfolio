import { useEffect } from 'react';

const SITE_URL = 'https://harshit-portfolio-eight-gamma.vercel.app';

/** Updates document title, description, canonical link, and Open Graph metadata per route. */
export function usePageMeta({ title, description, path = '/' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Harshit Sharma`
      : 'Harshit Sharma — Software Engineer · AI · Security';
    document.title = fullTitle;

    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el && value) el.setAttribute(attr, value);
    };

    const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);
  }, [title, description, path]);
}
