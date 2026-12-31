import Image from 'next/image';

// Cloudinary URLs are resized by Cloudinary itself (lib/cloudinary-loader.js).
const OPTIMIZABLE = ['https://res.cloudinary.com/'];

// Other URLs (Medium, legacy Base64) are rendered unoptimized and bypass the loader.
export function SmartImage({ src, alt = '', ...props }) {
  if (!src) return null;
  const optimizable = OPTIMIZABLE.some((host) => src.startsWith(host));
  return <Image src={src} alt={alt} unoptimized={!optimizable} {...props} />;
}
