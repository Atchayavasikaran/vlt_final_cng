/**
 * Resolves backend gateway origin for API, uploads, and WebSocket calls.
 * - In local dev (Vite proxy) or Docker Nginx, leave VITE_GATEWAY_URL unset for relative paths.
 * - On Vercel + Render, set VITE_GATEWAY_URL=https://<your-gateway>.onrender.com.
 */
export const getGatewayOrigin = () => {
  const explicitGateway = (import.meta.env.VITE_GATEWAY_URL || '').trim().replace(/\/+$/, '');
  if (explicitGateway) return explicitGateway;

  const explicitApi = (import.meta.env.VITE_API_URL || '').trim();
  if (explicitApi && explicitApi.startsWith('http')) {
    return explicitApi.replace(/\/api\/?$/, '').replace(/\/+$/, '');
  }

  return '';
};

export const getApiBaseUrl = () => {
  const origin = getGatewayOrigin();
  return origin ? `${origin}/api` : '/api';
};

export const resolveApiUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const origin = getGatewayOrigin();
  return origin ? `${origin}${normalized}` : normalized;
};
