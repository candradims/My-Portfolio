const MEDIA_BASE_URL = (import.meta.env.VITE_MEDIA_BASE_URL?.trim() || '/r2').replace(
  /\/+$/,
  '',
);

export function getMediaUrl(path) {
  const cleanPath = String(path).replace(/^\/+/, '');
  return `${MEDIA_BASE_URL}/${cleanPath}`;
}
