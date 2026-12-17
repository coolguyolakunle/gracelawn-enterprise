// Local previews talk to the local Flask app. Deployed pages use Netlify's /api proxy.
(() => {
  const host = window.location.hostname;
  const isLocal = window.location.protocol === 'file:'
    || host === 'localhost'
    || host === '127.0.0.1'
    || host === '::1';
  const apiOrigin = isLocal ? 'http://127.0.0.1:5000' : '';

  window.gracelawnApiUrl = (path) => `${apiOrigin}${path.startsWith('/') ? path : `/${path}`}`;
})();
