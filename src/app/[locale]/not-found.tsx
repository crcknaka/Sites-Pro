import type { Metadata } from 'next';
import Link from 'next/link';
import { getI18n } from '@/i18n/server';
import ThemeImage from '@/components/theme-image';

/** The 404 gets its own tab title instead of inheriting the home page's. */
export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.notFound.title, robots: { index: false, follow: true } };
}

export default async function NotFound() {
  const { t } = await getI18n();
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 pb-16 pt-24 sm:pt-28 text-center">
      {/* empty browser window with its plug pulled; edges fade to transparent */}
      <ThemeImage
        src="/illustrations/404"
        alt=""
        width={1200}
        height={800}
        sizes="(min-width: 640px) 480px, 90vw"
        className="h-auto w-full max-w-[480px] select-none"
        draggable={false}
      />

      <p
        className="-mt-4 text-7xl font-bold tracking-tighter sm:text-8xl"
        style={{
          background: 'linear-gradient(90deg, var(--accent-1), var(--accent-2))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        404
      </p>

      <h1 className="mt-4 text-2xl font-semibold text-[var(--fg)] sm:text-3xl">
        {t.notFound.title}
      </h1>

      <p className="mt-3 max-w-md text-[var(--text-muted)]">
        {t.notFound.text}
      </p>

      <Link
        href="/"
        className="
          mt-8 inline-flex items-center gap-2
          rounded-xl px-6 py-3
          text-sm font-medium text-black
          transition-all hover:opacity-90
          shadow-lg shadow-[var(--accent-1)]/20
        "
        style={{ background: 'var(--accent-1)' }}
      >
        <span>&#8592;</span>
        {t.notFound.home}
      </Link>
    </section>
  );
}
