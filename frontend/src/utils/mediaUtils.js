import { resolveApiUrl } from './apiBase';

/**
 * Resolves media URLs properly between Vite dev server, Gateway, and backend API server.
 */
export const getMediaUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('blob:') || url.startsWith('data:')) {
    return url;
  }
  return resolveApiUrl(url);
};

export default getMediaUrl;
