/** Адрес публикации этого фронтенда на GitHub Pages. */
export const SITE_ORIGIN = 'https://dusha01.github.io';
export const SITE_BASE = '/Priority-VUZ';
export const SITE_URL = `${SITE_ORIGIN}${SITE_BASE}`;

export function canonicalUrl(pathname: string): string {
	if (pathname === '/') return `${SITE_URL}/`;
	return `${SITE_URL}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
}
