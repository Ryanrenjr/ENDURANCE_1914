export function resolveSiteOrigin(env: { SITE_URL?: string; VERCEL_ENV?: string; VERCEL_URL?: string; SITE_INDEXING?: string }) {
  const configured = env.SITE_URL || (env.VERCEL_ENV === 'preview' && env.VERCEL_URL ? `https://${env.VERCEL_URL}` : undefined);
  if (env.VERCEL_ENV === 'production' && !env.SITE_URL) throw new Error('Set the confirmed SITE_URL before a production build; no public domain has been assumed.');
  if (!configured) return { origin: undefined, index: false };
  const url = new URL(configured);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw new Error('SITE_URL must be an HTTP(S) origin without credentials, path, query or fragment');
  if (env.VERCEL_ENV === 'production' && (url.protocol !== 'https:' || ['localhost','127.0.0.1','example.com'].includes(url.hostname) || /\.(test|invalid|example)$/.test(url.hostname))) throw new Error('Production SITE_URL must be the confirmed public HTTPS origin');
  return { origin: url.origin, index: env.SITE_INDEXING === 'enabled' && env.VERCEL_ENV !== 'preview' };
}
