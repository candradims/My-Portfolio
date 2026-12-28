const DEFAULT_R2_PUBLIC_URL = 'https://pub-6908dba0e10b4793b1ff8f56008013cc.r2.dev';

const R2_BASE_URL = (
  import.meta.env.VITE_R2_PUBLIC_URL?.trim() || DEFAULT_R2_PUBLIC_URL
).replace(/\/+$/, '');

export function getMediaUrl(path) {
  const cleanPath = String(path).replace(/^\/+/, '');
  return `${R2_BASE_URL}/${cleanPath}`;
}
