'use client';

// Resize/compress on Cloudinary's CDN instead of the Next.js optimizer.
// The optimizer downloads the full original first and gives up after 7s (504),
// so large uploads never appeared. SmartImage only optimizes Cloudinary URLs;
// everything else is unoptimized and never reaches this loader.
export default function cloudinaryLoader({ src, width, quality }) {
  const marker = '/image/upload/';
  const i = src.indexOf(marker);
  if (i === -1) return src;
  const q = quality ? `q_${quality}` : 'q_auto';
  const transform = `f_auto,c_limit,w_${width},${q}`;
  return `${src.slice(0, i + marker.length)}${transform}/${src.slice(i + marker.length)}`;
}
