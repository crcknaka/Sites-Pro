import Image, { type ImageProps } from 'next/image';

/* ======================================================
   THEME IMAGE — a raster picture drawn twice, for the dark and
   the light theme: `${src}-dark.webp` and `${src}-light.webp`.
   CSS (.theme-only-dark / .theme-only-light in globals.css) hides
   the one that does not match <html data-theme>; both are lazy,
   and browsers do not fetch a lazy image that is display: none,
   so a visitor downloads only their theme's picture.
====================================================== */

type Props = Omit<ImageProps, 'src'> & {
  /** Path without the theme suffix and extension, e.g. /illustrations/404. */
  src: string;
  /** Bump when the files change: /_next/image caches by URL for hours. */
  version?: number;
};

export default function ThemeImage({ src, version = 1, alt, className = '', ...rest }: Props) {
  const v = `?v=${version}`;
  return (
    <>
      <Image {...rest} alt={alt} src={`${src}-dark.webp${v}`} className={`theme-only-dark ${className}`} />
      <Image {...rest} alt={alt} src={`${src}-light.webp${v}`} className={`theme-only-light ${className}`} />
    </>
  );
}
