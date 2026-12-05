import ThemeImage from './theme-image';
import type { ServiceKey } from '@/data/services';

/* ======================================================
   SERVICE HERO IMAGE — the isometric scene at the top of a service
   page, in the same line-art style as the home page cards. One
   picture per service and theme in public/illustrations/hero/
   (<service>-dark.webp, <service>-light.webp, 1200×800, edges fade
   into the page background). Services without a scene keep their
   own hero: maintenance and SEO/GEO show a drawn explainer.
====================================================== */

export const HERO_SCENES: readonly ServiceKey[] = [
  'web',
  'ecommerce',
  'web-platforms',
  'ai',
  'consulting',
  'payments',
  'crm',
  'multilingual',
];

export function hasHeroScene(service: ServiceKey | undefined): service is ServiceKey {
  return !!service && HERO_SCENES.includes(service);
}

export default function ServiceHeroImage({ service }: { service: ServiceKey }) {
  return (
    <ThemeImage
      src={`/illustrations/hero/${service}`}
      alt=""
      width={1200}
      height={800}
      sizes="(min-width: 1024px) 640px, 100vw"
      className="pointer-events-none h-auto w-full select-none"
      draggable={false}
    />
  );
}
