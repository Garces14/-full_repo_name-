export function getApiUrl(path = '') {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev${normalizedPath}`;
  }

  return `http://localhost:8000${normalizedPath}`;
}
