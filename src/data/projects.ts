export type ProjectCategory = 'Websites' | 'Commerce' | 'Apps' | 'Fintech';

import type { ServiceKey } from './services';
import type { Locale } from '@/i18n';
import { projectsLv } from './projects.lv';
export type { ServiceKey } from './services';

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory | ProjectCategory[];
  description: string;
  challenge?: string;
  solution?: string | string[];
  result?: string;
  image: string;
  images?: string[];
  /** Square brand mark, shown next to the title on the case page. */
  logo?: string;
  /** Platform and stack the project actually runs on, shown as chips. */
  tech?: string[];
  /** Service pages this case belongs to — drives cross-linking in both directions. */
  services?: ServiceKey[];
  /** Wide app screenshots: gallery goes full-width above the copy instead of the side column. */
  layout?: 'landscape';
  /** Short honest state, e.g. 'Prototype · road to MVP'. Shown as a badge next to the category. */
  status?: string;
  /** Our own product rather than client work — counted and listed on the About page. */
  own?: boolean;
  /** <title> for the case page when the plain title says too little (≤ ~48 chars; " | SitesPro" is appended). */
  seoTitle?: string;
  /** Meta description when `description` runs past ~160 characters. */
  metaDescription?: string;
  /** Content date for the sitemap — bump when the case copy or images change. */
  updated?: string;
  link?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  tiktok?: string;
  youtube?: string;
  googlePlay?: string;
}

export const projects: Project[] = [
  {
    slug: 'vadi',
    title: 'Vadi',
    seoTitle: 'Vadi – Accounting SaaS for Latvian Businesses',
    updated: '2026-11-20',
    own: true,
    category: 'Fintech',
    layout: 'landscape',
    tech: ['Next.js', 'React', 'VID EDS API', 'AI document recognition', 'Multilingual (LV/EN/RU)'],
    services: ['web-platforms', 'ai', 'consulting', 'payments', 'multilingual'],
    description: 'Accounting SaaS for Latvian sole traders, micro-enterprises and small companies – invoices, payroll, taxes and VID EDS declarations in one system that tells you what is due, when and how much.',
    metaDescription: 'Accounting SaaS for Latvian sole traders and small companies: tax calendar, payroll, VAT and VID EDS declarations, bank matching and AI receipt scanning.',
    challenge: `
      Latvian bookkeeping punishes anyone without an accountant: VAT, payroll
      taxes, MUN and CIT all run on their own deadlines and formulas, and the
      cost of a mistake is a VID penalty. Build a product that a courier, an IT
      freelancer or a five-person SIA can run alone – accurate enough to be
      trusted with real tax filings, simple enough to need no accounting
      background, and fast enough to set up in minutes. On top of that, the
      product had to reach an audience that does not search for "accounting
      software" – it searches for "how much tax do I pay on 1500 euro".
    `,
    solution: [
      'Tax calendar as the core UX – every deadline with its already-calculated amount, one click from reminder to done',
      'Payroll engine with a full gross-to-net breakdown: tax-free minimum, allowances, sick pay and holiday pay by average earnings',
      'VAT, employer report and CIT generated as VID EDS XML; MUN declaration filed straight from the system via the EDS API',
      'Bank statement import with automatic matching to invoices and expenses, and categorisation rules for recurring payments – explicit, tested rules rather than guesswork',
      'PDF invoicing with VAT marks',
      'AI receipt and invoice scanning: Mistral OCR reads the photo or PDF, a language model turns the text into JSON that is validated field by field, and the app pre-fills a draft expense – date, number, supplier, total, printed VAT and a VAT-regime hint – that the user checks before anything is posted; VAT itself is then calculated by rules, not by the model',
      'Onboarding that pulls company details from the business register and sets up the chart of accounts – ready to work in about ten minutes',
      'Eight free public tax calculators on current-year rates (salary gross↔net, self-employed, MUN, regime comparison, VAT, dividends and CIT, vacation pay, sick pay), each result shown with its full breakdown',
      'Industry landing pages for couriers, taxi drivers, IT freelancers, beauty and wellness, e-commerce, trades and construction, tutors, consultants, retail, health and legal professionals',
      'Multi-user access for accountants and teams, audit log of who changed what, and invite-only permissions',
      'Data stored in an EU data centre with daily automatic backups',
      'Three subscription tiers (€9 / €17 / €35 per month incl. VAT) with a 7-day trial that needs no payment card',
      'Multilingual product and marketing site (LV / EN / RU) on Next.js, with a help and documentation portal',
    ],
    result: `
      A self-serve accounting platform that removes the guesswork from Latvian
      tax compliance: users always see what is due and when, declarations leave
      the system in the exact format VID expects, and onboarding takes about ten
      minutes instead of an accountant's onboarding call. The free calculators
      and industry pages turn high-intent tax searches into an organic acquisition
      channel that feeds the trial, while accountants get a shared workspace for
      the clients they manage. Vadi is live at [vadi.lv](https://vadi.lv/).
    `,
    image: '/projects/covers/vadi.webp?v=5',
    images: [
      '/projects/screenshots/vadi-dashboard.jpg?v=5',
      '/projects/screenshots/vadi-tax-calendar.jpg?v=5',
      '/projects/screenshots/vadi-income.jpg?v=5',
      '/projects/screenshots/vadi-expenses.jpg?v=5',
      '/projects/screenshots/vadi-finances.jpg?v=5',
    ],
    logo: '/projects/logos/vadi.svg',
    link: 'https://vadi.lv/',
    facebook: 'https://www.facebook.com/vadi.lv',
    instagram: 'https://www.instagram.com/vadi.lv',
    linkedin: 'https://www.linkedin.com/company/vadi-lv',
    tiktok: 'https://www.tiktok.com/@vadi_lv',
    youtube: 'https://www.youtube.com/@vadi-lv',
  },

  {
    slug: 'aqvamatrix',
    title: 'AQVA MATRIX',
    seoTitle: 'AQVA MATRIX – 3D Website for a Biotech Brand',
    updated: '2026-12-05',
    category: 'Websites',
    tech: ['Blender', 'Cycles', 'Three.js', 'WebGL', 'GLSL shaders', 'glTF', 'Vite', 'Node.js', 'Resend', 'Docker'],
    services: ['web', 'maintenance'],
    description: 'Brand website for AQVA MATRIX, a European biotech and biohacking brand of drinks that come alive in water – packaging and logo modelled and animated in Blender, brought to the browser as a live Three.js scene that turns, opens and changes as you scroll.',
    metaDescription: 'AQVA MATRIX: brand site with packaging modelled in Blender and shown as a live Three.js scene – five 3D hero scenes, product formats to turn, B2B form.',
    challenge: `
      AQVA MATRIX was launching its first line, PEPTIDE – a daily anti-age
      powder that is activated by water – and needed a site for distributors,
      pharmacies, clinics and water producers rather than a shop. The brand is
      about purity and precision, and its sign – an inverted triangle with a
      pearl – had to carry the whole look. The brief: a premium image site
      where the product can be turned in the hand before a single box is
      produced, smooth on a phone, and ready for new product lines and
      languages.
    `,
    solution: [
      'The PEPTIDE box and stick sachets modelled in Blender from the client’s print dielines, the artwork cut from the PDF into a texture atlas with a separate map for the gold foil, and exported as glTF for the web',
      'The sign in 3D: the AQ▽A letters of the logo with a pearl that is not part of the triangle but hangs from its tip and swings like a pendulum',
      'Stills and a looping hero video rendered in Blender Cycles from the same scene – one source for the site, print and social',
      'A hero slider of five live 3D scenes: the logo over rippling water; the dosing ritual – tap the foil, the dose falls into the bottle, the cap closes and the water takes the colour of the line; particles rising from the water to form the sign; the sign frozen in an ice cube; a pearl drop falling into water',
      'Scroll drives the scene: each section switches the 3D view, menu jumps cut through a curtain instead of flying past every scene, and on a phone the 3D sections snap into place',
      'A products section where every format – box, sticks, 150 g jar, bottle with a dosing cap, the cap on its own – can be rotated and played: the jar lifts its lid, the bottle runs “press, shake”, the foil on the cap tears into petals',
      'For distributors: a retail shelf with all four formats and price tags, a counter display for six boxes and a shipper carton for twelve, their print drawn live on canvas',
      'Small reactions everywhere – the pearl flinches, the logo jumps, a click sends a ring across the water – with particles computed in shaders and touch rotation that never blocks page scrolling',
      'A partnership form delivered as a branded e-mail through Resend, with spam protection and no captcha',
      'Hosted on our server in a Docker container, open to search with canonical links, an OG image and a sitemap',
    ],
    result: `
      Partners see the product before it reaches a shelf: every format can be
      turned, opened and shaken in the browser, and the same Blender models
      give the brand stills and video for print and social. The site has been
      live on aqvamatrix.com since December 2026 and is built to take the next
      product lines and languages.
    `,
    image: '/projects/covers/aqvamatrix.webp?v=2',
    images: [
      '/projects/screenshots/aqvamatrix.jpg?v=2',
      '/projects/screenshots/aqvamatrix-2.jpg?v=2',
      '/projects/screenshots/aqvamatrix-3.jpg?v=2',
      '/projects/screenshots/aqvamatrix-4.jpg?v=2',
      '/projects/screenshots/aqvamatrix-5.jpg?v=2',
    ],
    logo: '/projects/logos/aqvamatrix.png',
    link: 'https://aqvamatrix.com/',
  },

  {
    slug: 'vinylera',
    title: 'Vinylera',
    seoTitle: 'Vinylera – Record Shop with a Custom Back Office',
    updated: '2026-10-18',
    category: ['Commerce', 'Apps'],
    layout: 'landscape',
    tech: ['Next.js', 'React', 'TypeScript', 'Prisma', 'MySQL', 'Auth.js', 'Discogs API', 'PDF generation', 'Multilingual (LV/RU/EN)', 'Vitest'],
    services: ['web-platforms', 'ecommerce', 'crm', 'multilingual'],
    description: 'Custom-built system for a Riga record and hi-fi shop – a three-language online store on top of a back office that runs the whole business: shop till with cash-register reconciliation, sales ledger for the accountant, Discogs import, orders, invoices, clients, wish lists, suppliers and stock.',
    metaDescription: 'Custom online store and back office for a Riga vinyl shop: shop till, sales ledger, Discogs import, orders, invoices, clients, wish lists and stock control.',
    challenge: `
      Vinylera sells new and second-hand records, CDs, cassettes and vintage
      hi-fi from a shop in Riga and online. Every copy is one of a kind – its
      own condition grades, its own price, often bought from a private person –
      and the same shelf feeds the counter, the website and the occasional fair.
      The old site handled the catalogue and little else; sales at the counter,
      VAT under the second-hand margin scheme, write-offs and the accountant's
      monthly report lived in spreadsheets. No off-the-shelf shop platform models
      that, so the brief was a system built around how the shop actually works,
      with its whole history carried over from the old database.
    `,
    solution: [
      'Back office of about 30 screens that works like a CRM for the shop – dashboard, orders, invoices, clients, wish lists, till, sales ledger, catalogue, categories, suppliers and site content – with several staff accounts, and lists that keep their search, filters and page',
      'Shop till: scan a sticker or search the catalogue, add services and accessories from its own price list, apply the client\'s standing discount, take a receipt number and payment method; four VAT modes per line (21%, 5% for books, the second-hand margin scheme, none for gift cards) and till departments reconciled against the cash register\'s Z-report',
      'Sales ledger ("Aprite") for the accountant: every sale, return, write-off and outside sale in one register with spreadsheet-style column filters, period presets, column sets for the cashier and the accountant, cost and profit per line, and Excel/CSV export',
      'Product cards with a full price chain – purchase price, markup, discount, VAT and profit, recalculated from whichever field is edited – plus inventory number, supplier invoice and condition grades for record and sleeve',
      'Discogs import from a release or marketplace link: artist, label, format, styles, year, country and the seller\'s price and grades pulled into the card in one click',
      'Orders with a server-enforced status flow, full change history, delivery repriced by tariff on edit, and a preview of every e-mail before it goes out – editable, in Latvian, Russian or English, with the PDF invoice attached on confirmation',
      'Documents beyond the order invoice: advance, prepayment and credit invoices for private and business buyers, a numbering series that stays unique when two people issue at once, and a searchable register with re-download and "copy as new"',
      'Client directory with statuses, standing discounts and purchase history; storefront orders find their client by phone number. A wish list tracks who is waiting for what through six steps, from new to fulfilled',
      'Stock that only moves with a reason – written off, returned to supplier, gift, sold outside the shop – and the purchase cost frozen at that moment, so the loss stays right after a re-price',
      'Batch printing of 62×32 mm thermal stickers with QR codes, up to 200 per PDF',
      'Storefront in Latvian, Russian and English: catalogue filters by artist, genre, style, country, label, condition, price and stock that recount to the search results, nine product badges, live price and stock check in the cart, product structured data and hreflang',
      'Staff signed into the admin see the shop as a customer does, with an edit link on every page and product card',
      'Migration from the old site: its database merged into the new schema with every product, order and client, old addresses redirected, schema changes applied automatically on each deploy',
      'Two security and code audits with every finding closed, rate limits and an anti-bot checkout, and more than 300 automated tests run on every push',
    ],
    result: `
      The shop runs on one system instead of a website plus spreadsheets: a sale
      at the counter, an online order and a write-off all land in the same
      ledger the accountant exports at month end, priced under the right VAT
      regime. The old site's stock, clients and order history came across
      intact, and every part of the job – pricing a used LP, chasing a client's
      wish, closing the till – has a screen built for it. Under the hood: about
      40,000 lines of TypeScript, 41 API routes and 28 database migrations.
    `,
    image: '/projects/covers/vinylera.webp?v=4',
    images: [
      '/projects/screenshots/vinylera/aprite.jpg',
      '/projects/screenshots/vinylera/till.jpg',
      '/projects/screenshots/vinylera/product-form.jpg',
      '/projects/screenshots/vinylera/order.jpg',
      '/projects/screenshots/vinylera/wishes.jpg',
      '/projects/screenshots/vinylera/catalogue.jpg',
      '/projects/screenshots/vinylera/storefront.jpg',
    ],
    logo: '/projects/logos/vinylera.png',
    link: 'https://vinylera.eu/',
    facebook: 'https://www.facebook.com/vinylera.eu',
    instagram: 'https://www.instagram.com/vinylera.eu',
    tiktok: 'https://www.tiktok.com/@vinylera.eu',
    youtube: 'https://www.youtube.com/@vinilaera',
  },

  {
    slug: 'parkspa',
    title: 'Park Spa',
    seoTitle: 'Park Spa – Spa Website with Online Gift Cards',
    updated: '2026-11-18',
    category: ['Websites', 'Commerce'],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'SQLite', 'Stripe', 'PDF generation', 'QR codes', 'Multilingual (LV/RU/EN)', 'Custom admin panel'],
    services: ['web', 'web-platforms', 'payments', 'multilingual', 'seo-geo', 'maintenance'],
    description: 'New website for a spa salon in the centre of Riga, replacing an old WordPress site – a treatment catalogue in Latvian, Russian and English, gift cards sold online through Stripe and delivered as a PDF with a QR code, a check-in screen for the front desk, and an admin panel the salon runs on its own.',
    metaDescription: 'Park Spa, Riga: spa website in LV/RU/EN with a treatment catalogue, gift cards paid via Stripe and sent as a PDF with a QR code, front-desk check-in, admin.',
    challenge: `
      Park Spa had two old WordPress sites for the same salon – parkspa.lv and
      vspa.lv – with different prices and different rules. Gift cards, the
      thing people most often buy from a spa as a present, could only be bought
      at the desk or by messaging the salon. The brief: one fast site in three
      languages, gift cards that can be bought at any hour, a way for staff to
      check a card at the desk without extra hardware – and all of it run by
      the salon itself.
    `,
    solution: [
      'One site in place of two old WordPress sites (parkspa.lv and vspa.lv): the content of both inventoried and merged, prices reconciled',
      'Treatment catalogue in Latvian, Russian and English – medical massages, VIP programmes, couples rituals and treatments – with price variants by duration and number of guests, and discounts shown against the regular price',
      'Three actions on every treatment: details, book (in the salon’s existing online booking system) and buy as a gift card; on mobile, WhatsApp, a call and Waze are always one tap away',
      'Gift cards for a ritual, a multi-visit pass or a set amount, paid by card through Stripe Checkout; a finder narrows them by section, recipient, budget and discount, and keeps the choice in the address so it can be shared',
      'After payment the buyer gets an e-mail in their language with a printable PDF card attached, and the salon gets a notification; the paid state is set in one place, so the e-mails go out exactly once whatever confirms the payment',
      'A QR code on every card opens a check-in screen for staff: the status in large type (valid, already used, not found), one big button to record a visit and undo for the last one – any phone camera works, no scanner needed',
      'Admin panel for the salon team: treatments, categories, prices and variants, gift cards, hero slides with a focus point and show dates for promotions, featured picks, gallery uploads, staff accounts and complimentary cards',
      'A journal of articles in three languages for search and AI answers, with live price cards instead of prices written into the text',
      'Privacy policy, salon rules and contraindications in three languages; the Google map loads only on click, so the site needs no cookie banner',
      'Hosted on our server with daily off-site backups of the database and uploads, and a tested restore',
    ],
    result: `
      The salon now sells gift cards around the clock instead of only over the
      counter, and staff check them at the desk with any phone. Treatments,
      prices and promotions are updated by the salon itself in three languages.
      Live since September 2026, the site keeps gaining features – we develop
      and maintain it as the salon grows.
    `,
    image: '/projects/covers/parkspa.webp?v=1',
    images: [
      '/projects/screenshots/parkspa.jpg?v=1',
      '/projects/screenshots/parkspa-2.jpg?v=1',
      '/projects/screenshots/parkspa-3.jpg?v=1',
    ],
    logo: '/projects/logos/parkspa.svg',
    link: 'https://parkspa.lv/',
    facebook: 'https://www.facebook.com/Parkspa2/',
  },

  {
    slug: 'payment-gateway',
    title: 'White-label Payment Gateway',
    seoTitle: 'White-label Payment Gateway Prototype',
    category: ['Fintech', 'Apps'],
    status: 'Prototype · road to MVP',
    layout: 'landscape',
    tech: ['Go', 'PostgreSQL', 'REST API', 'HMAC signing', 'State machine', 'Double-entry ledger', 'Docker'],
    services: ['web-platforms', 'consulting', 'payments'],
    description: 'Payment orchestration core built for a fintech client – merchant API, payment state machine, double-entry ledger, cascading acquirer routing, settlements with rolling reserve and a white-label hosted checkout. Working prototype, acquirers simulated.',
    metaDescription: 'Prototype payment gateway core for a fintech client: merchant API, payment state machine, double-entry ledger, acquirer routing and white-label checkout.',
    challenge: `
      A fintech client needed the core of a payment gateway before signing
      acquirer contracts: something that proves the money model – how a payment
      moves through its states, how client funds stay apart from fees, what
      happens when an acquirer declines, times out or charges back – and that
      partners could put their own brand on. One constraint shaped everything:
      card data must never touch the system, so the build had to be honest
      about its PCI posture from the first commit.
    `,
    solution: [
      'Merchant REST API with idempotency keys, HMAC request signing, test and live key modes and rate limiting; the API reference is generated from the OpenAPI spec',
      'Payment state machine with enforced transitions – create, capture (partial), refund (partial, multiple), void – and a per-payment event timeline with every provider attempt',
      'Double-entry ledger in integer minor units; client funds kept apart from fee revenue, the safeguarding shape payment regulators expect',
      'Provider routing that cascades only on retryable declines; an acquirer timeout parks the payment in processing instead of authorising the same card twice',
      'Adaptive routing that ranks acquirers by observed authorisation rate with 10% exploration, and a route tester that dry-runs any payment through the live rules',
      'Transactional outbox feeding signed merchant webhooks, with exponential backoff and a dead-letter queue that can be replayed by hand',
      'Funding and settlements on the same ledger: acquirer statements reconciled line by line, rolling reserve held and released after T+N banking days, FX at the ECB reference rate less a spread',
      'Chargebacks modelled end to end – funds leave when the case opens, the fee is charged either way, a merchant whose balance no longer covers it ends up owing it',
      'White-label tenants managed from Settings: partner branding on checkout and portal, revenue share posted to the ledger on every capture',
      'Hosted checkout with zero JavaScript and no third-party resources – an empty PCI script inventory that cannot drift, with a 3-D Secure challenge branch',
      'Operator console (dashboard, payments, merchants, routing control room, ledger with integrity checks, payouts) and a read-only merchant portal opened by signed link',
      'One Go binary with templates and assets embedded, PostgreSQL, CI, and a demo seed spread over 30 days so every screen looks real',
    ],
    result: `
      A working prototype that runs the whole money cycle – authorise, capture,
      webhook, settle, reserve, reconcile, charge back – against simulated
      acquirers, with the seams (engine, router, providers, workers) already
      where the production services will be. Deliberately not built yet: real
      acquirer adapters, KYB and AML onboarding, cardholder payouts and merchant
      sign-in. That is the MVP roadmap, and the client can now scope it against
      something that runs.
    `,
    image: '/projects/covers/payment-gateway.webp?v=4',
    logo: '/projects/logos/payment-gateway.svg',
    images: [
      '/projects/screenshots/gateway/dashboard.jpg',
      '/projects/screenshots/gateway/payment-detail.jpg',
      '/projects/screenshots/gateway/routing.jpg',
      '/projects/screenshots/gateway/payouts.jpg',
      '/projects/screenshots/gateway/checkout.jpg',
    ],
  },

  {
    slug: 'liquid-silk',
    title: 'Liquid Silk',
    seoTitle: 'Liquid Silk – Interactive WebGL Shader Gallery',
    own: true,
    category: 'Apps',
    layout: 'landscape',
    tech: ['WebGL', 'GLSL shaders', 'Web Audio', 'Zero dependencies'],
    services: ['web-platforms'],
    description: 'Interactive WebGL gallery of fourteen pointer-reactive scenes – liquid gold, a solar eclipse, ion storms, a living map – each with its own generative soundtrack. One HTML file, no dependencies, no build step.',
    metaDescription: 'Fourteen pointer-reactive WebGL scenes with generative Web Audio in one dependency-free HTML file – shader lighting, particles and adaptive quality.',
    challenge: `
      Show what a browser can do with nothing but a fragment shader: fourteen
      distinct scenes that react to every pointer movement, sound that is
      synthesised live rather than played from files, and all of it tuned for
      a trackpad – pinch, two-finger scroll, force click – while holding 60 fps
      on a Retina display and not going black when the GPU drops the context.
    `,
    solution: [
      'Fourteen fragment-shader scenes on pure WebGL 1, sharing one input pipeline: pointer trail, ripples, hue, flow direction and zoom',
      'Scene-specific optics – specular lighting from the cursor, chromatic dispersion on glass edges, ray-marched light shafts, thin-film iridescence, gravitational lensing',
      'A CPU particle scene with 3 000 bodies: attraction, swirl forces and shockwave impulses rendered as additive point sprites',
      'Generative sound in Web Audio with zero audio files – every scene gets its own drone chord, wind colour and pluck voice; wind follows pointer speed, pitch follows the hue dial',
      'Trackpad-first controls: two-finger scroll shifts palette and rotates flow, pinch zooms, click sends a shockwave, force click dimples the scene; touch equivalents on phones',
      'Adaptive quality – a frame-time average scales render resolution so heavy scenes hold 60 fps, deep idle halves the frame rate to save battery, DPR capped at 2',
      'Survives GPU context loss by rebuilding programs and buffers on restore; respects prefers-reduced-motion',
      'Custom cursor with difference blend, scene rail, per-scene hero titles, film grain, vignette and a filmic tone curve – all in a single dependency-free HTML file',
    ],
    result: `
      A screensaver-grade WebGL piece that opens from a single file in any
      modern browser, runs smoothly on a laptop GPU, and doubles as a living
      reference for shader techniques we reuse in client work: procedural
      lighting, particle systems, adaptive rendering budgets and synthesised
      audio without a single asset download.
    `,
    image: '/projects/covers/liquid-silk.webp?v=4',
    images: [
      '/projects/screenshots/liquid-silk/scene-01.jpg',
      '/projects/screenshots/liquid-silk/scene-02.jpg',
      '/projects/screenshots/liquid-silk/scene-04.jpg',
      '/projects/screenshots/liquid-silk/scene-08.jpg',
      '/projects/screenshots/liquid-silk/scene-14.jpg',
    ],
    link: 'https://crcknaka.github.io/liquid-silk/',
  },

  {
    slug: 'agency-crm',
    title: 'Web Studio CRM',
    seoTitle: 'Custom CRM for a Web Studio – Case Study',
    updated: '2026-10-02',
    own: true,
    category: 'Apps',
    status: 'Internal product · in daily use',
    layout: 'landscape',
    tech: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Row-level security', 'Email automation', 'PDF generation', 'LLM integration'],
    services: ['web-platforms', 'ai', 'crm'],
    description: 'CRM built for a web development company – cold-call lists, a stage-guided sales pipeline, projects with kanban and client portal, agreements and acceptance acts as PDF, invoicing through the accounting SaaS, email tracking and a shared calendar.',
    metaDescription: 'Custom CRM for a web studio: cold-call lists, stage-guided pipeline, projects with client portal, PDF agreements, recurring invoicing and AI writing help.',
    challenge: `
      A small web studio runs on the same few people doing sales, delivery and
      billing, and off-the-shelf CRMs model none of that: cold-call lists that
      turn into leads, a demo-first sales method with a script for every stage,
      projects that need a kanban and a client-facing view, and documents that
      must come out as proper Latvian agreements and acceptance acts. The brief
      was one internal tool that follows the studio's actual process instead of
      bending the process to the tool.
    `,
    solution: [
      'Pre-lead lists for cold calling – status per company, callbacks, comments, one-click conversion into a lead',
      'Sales pipeline with enforced stage transitions and stage guides: scripts, checklists and tips shown at the stage where they apply, lost reasons required on the way out',
      'Lead workspace: contacts with multiple phones, call log with outcomes, follow-ups, a requirements questionnaire the client can fill via a signed link, activity history',
      'Projects with a task kanban, checklists, comments with @mentions, files, encrypted credentials and support items; badge counts served by one database function',
      'Client portal and an owner-only "view as client" preview, so the studio sees exactly what the customer sees',
      'Documents: agreements and acceptance acts rendered from HTML templates to A4 PDF with headless Chrome; invoices drafted in the CRM and issued through the accounting platform, which owns numbering, VAT and payment status via a signed webhook',
      'Monthly billing plans that issue and email recurring invoices unattended, resumable if a run fails, double-billing prevented by a database constraint',
      'Email: templates, scheduled sends, open and reply tracking through an inbox poller, unsubscribe handling; shared calendar synced with Google',
      'Reports on pipeline, revenue and team activity; notifications, news feed and a rich-text editor that keeps pasted formatting from Word and Docs',
      'AI writing helper on the user\'s own API key – Gemini, Claude, GPT or Llama on Groq, model picked per user – that improves, formalises, shortens or translates (EN/RU) lead notes, call logs, comments and task descriptions, following a custom tone prompt and keeping the formatting',
      'Multi-tenant from day one: organisations with owner and manager roles, row-level security on every table, credentials encrypted at rest',
    ],
    result: `
      The studio's whole operating loop – find, call, qualify, build, bill,
      support – lives in one app that mirrors how the team actually works. New
      staff learn the sales method from the stage guides instead of a wiki,
      recurring invoices go out without anyone remembering, and every client
      document comes from a template rather than a copied file.
    `,
    image: '/projects/covers/agency-crm.webp?v=4',
    images: [
      '/projects/screenshots/crm/dashboard.jpg',
      '/projects/screenshots/crm/leads-board.jpg',
      '/projects/screenshots/crm/project-detail.jpg',
      '/projects/screenshots/crm/calendar.jpg',
      '/projects/screenshots/crm/reports.jpg',
    ],
  },

  {
    slug: 'overline-gcc',
    title: 'Overline – Dubai & GCC',
    seoTitle: 'Overline GCC – Arabic B2B Shop for Dubai',
    updated: '2026-09-17',
    category: 'Commerce',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Arabic RTL layout', 'Multilingual (AR/EN/RU)', 'Custom admin panel', 'PDF generation', 'Docker'],
    services: ['web', 'web-platforms', 'ecommerce', 'multilingual'],
    description: 'Arabic-language catalogue and partner shop for Overline in the UAE – Italian aesthetic equipment sold from Business Bay, Dubai, with a native right-to-left layout, prices in dirhams, UAE tax invoices and WhatsApp straight to the Dubai team.',
    metaDescription: 'Arabic right-to-left catalogue and B2B partner shop for Overline in Dubai: prices in AED, UAE tax invoices, UAE legal texts and AR/EN/RU content.',
    challenge: `
      Arbidora Medical Trading, Overline's official distributor for the UAE and
      the Gulf, runs from Business Bay in Dubai and needed what the Baltic site
      already had – the full device catalogue, iSol cosmetics and a partner shop –
      for clinics that read Arabic, pay in dirhams, invoice under UAE VAT and
      reach their suppliers on WhatsApp. A translated copy would have become a
      second codebase drifting away from the first, and simply mirroring the
      stylesheet breaks every phone number, price and Latin model name inside an
      Arabic sentence.
    `,
    solution: [
      'One codebase, a second market: a region preset switches company, currency, VAT rate, time zone, languages and legal texts, and the Dubai site runs as its own instance with its own database and media storage',
      'Arabic as a first-class language rather than a toggle – a right-to-left layout built on logical CSS properties, mirrored arrows and menus, IBM Plex Sans Arabic and El Messiri typefaces',
      'Bidirectional text handled line by line: phone numbers, prices, addresses and Latin model names keep their own direction inside Arabic text',
      'All 52 devices and the cosmetics range described in Arabic, English and Russian, with transactional emails in each language',
      'Prices in AED and invoices under UAE rules – 5% VAT, the distributor\'s TRN turning the PDF into a Tax Invoice, dates on Dubai time and a separate numbering series',
      'Privacy policy, terms and cookie policy written for UAE law in all three languages; GCC countries, trade licence and TRN at partner registration',
      'Partner-only prices and ordering: a clinic registers, the distributor approves it, and only then do prices, cart and checkout open',
      'WhatsApp button and contacts routed to the Dubai office, with a Business Bay map on the contacts page – the channel Gulf clients actually use',
      'Region-specific share card and an English admin panel the distributor\'s team runs without a developer',
    ],
    result: `
      Overline's Gulf distributor got a site that reads natively in Arabic
      instead of looking like a mirrored European one: a clinic anywhere in the
      GCC can browse the whole range in its own language, register as a partner
      and receive a UAE tax invoice in dirhams. Because both markets share one
      codebase, every improvement made for the Baltic site reaches Dubai with the
      next deploy.
    `,
    image: '/projects/covers/overline-gcc.webp?v=4',
    images: [
      '/projects/screenshots/overline/gcc-home.jpg',
      '/projects/screenshots/overline/gcc-catalogue.jpg',
      '/projects/screenshots/overline/gcc-device.jpg',
      '/projects/screenshots/overline/gcc-contacts.jpg',
    ],
    logo: '/projects/logos/overline.svg',
    link: 'https://overline-gcc.com/ar',
  },

  {
    slug: 'overline-baltics',
    title: 'Overline – Baltics',
    seoTitle: 'Overline – B2B Beauty Equipment Shop, Baltics',
    updated: '2026-09-17',
    category: 'Commerce',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Docker', 'Custom admin panel', 'PDF generation', 'Email automation', 'Multilingual (LV/RU/EN)'],
    services: ['web', 'web-platforms', 'ecommerce', 'multilingual'],
    description: 'Catalogue and B2B partner shop for Overline, the Milan maker of aesthetic cosmetology equipment, in Latvia and Lithuania – 52 devices in six lines, iSol professional cosmetics at partner-only prices, orders and VAT-correct invoices across the EU.',
    metaDescription: 'B2B catalogue and partner shop for Overline in Latvia and Lithuania: 52 devices, partner-only cosmetics prices, stock and VIES-checked EU invoices.',
    challenge: `
      SIA Beauty Equipment represents Overline in Latvia and Lithuania and sells
      to two very different buyers: a clinic weighing a major equipment purchase,
      and a salon reordering serums and masks every month. Cosmetics prices are
      for the trade only, cross-border B2B orders need invoices that survive a
      VAT audit, and a small team wanted to run the catalogue, partners and
      orders in three languages without calling a developer.
    `,
    solution: [
      'Device catalogue of 52 Overline machines in six lines – Infinity, Elite, Elite+, Xilia, Exential and Smart – filterable by line, by application (face, body, hair removal) and by new arrivals, plus accessories and training pages',
      'Device pages with photo galleries, key features, embedded video and downloadable PDF brochures',
      'iSol Beauty and O\'Care cosmetics with brand, category and offer filters; prices, cart and ordering unlock only for partners the admin has approved',
      'Stock reserved when an order is placed and returned if it is cancelled, "New" and "Sale" flags, and a volume discount on three or more identical items set in the admin',
      'PDF invoices with yearly numbering; partners elsewhere in the EU get zero-rated reverse-charge invoices once their VAT number is confirmed by the European Commission\'s VIES service, and the cart\'s VAT breakdown matches the invoice to the cent',
      'Admin panel the client runs alone: devices, products and brands in three languages, partner approval and CSV export, order statuses, editable email templates, contacts, company details and About page figures',
      'About page built for trust – the chain from the Milan factory to the salon, how the work is done, client clinics, manufacturer facts, FAQ and company details',
      'Latvian, Russian and English with canonical and hreflang on every page, a sitemap with language alternates and share images for each device and product',
      'Layered parallax hero; self-hosted in Docker with PostgreSQL, media and database backups in Cloudflare R2, and transactional email through Resend',
    ],
    result: `
      A clinic can research a device in its own language and ask for an offer,
      an approved salon can reorder cosmetics at partner prices at any hour, and
      the team issues VAT-correct invoices across the EU without a spreadsheet.
      The codebase was later split into regions and now also runs Overline's
      Arabic-language site for Dubai and the GCC.
    `,
    image: '/projects/covers/overline-baltics.webp?v=4',
    images: [
      '/projects/screenshots/overline/eu-home.jpg',
      '/projects/screenshots/overline/eu-catalogue.jpg',
      '/projects/screenshots/overline/eu-cosmetics.jpg',
      '/projects/screenshots/overline/eu-about.jpg',
    ],
    logo: '/projects/logos/overline.svg',
    link: 'https://overline-global.com/',
    facebook: 'https://www.facebook.com/beautyequipment.latvia',
    instagram: 'https://www.instagram.com/beautyequipmentlatvia/',
  },

  {
    slug: 'teahouse-news-bot',
    title: 'TEAHOUSE News Bot',
    seoTitle: 'TEAHOUSE – AI Fintech News Digest Bot',
    updated: '2026-10-02',
    category: 'Apps',
    layout: 'landscape',
    tech: ['Python', 'FastAPI', 'Telegram Bot API', 'LLM integration', 'AI image generation', 'SQLite', 'Docker'],
    services: ['ai', 'web-platforms'],
    description: 'Telegram bot and web admin for the TEAHOUSE fintech channel: it collects the week’s news from nine sources, has AI score, sort and write the digest, makes a cover and posts to the channel on schedule.',
    metaDescription: 'AI news bot for a fintech Telegram channel: collects the week’s news, scores and sorts it with an LLM, writes the digest, makes a cover and posts on schedule.',
    challenge: `
      The TEAHOUSE community runs TH NEWS POST, a Telegram channel with a weekly
      fintech digest. Every issue means reading a dozen news sites, picking the
      stories that matter, writing a dozen headlines in the channel's format,
      finding a cover and posting on time – every single week. The brief was to
      automate that routine without handing the channel over to a model: the
      editor keeps the last word, the AI must never invent a story or a link,
      and every post has to fit Telegram's formatting and length limits.
    `,
    solution: [
      'News harvested from nine sources – Finextra, The Paypers, Finance Magnates, CoinDesk, Latvijas Banka and others – via RSS, sitemaps or page parsing; paste any URL and the bot detects the feed type itself',
      'Duplicates dropped by content hash, old articles pruned on a schedule, and every source weighted so stronger outlets rank higher',
      'AI editor in three passes: it puts each article into a category, scores it 0–100 with a one-line reason against editorial criteria the client writes in plain words, then writes the digest from the best-scored stories',
      'Hallucination guard: the model refers to stories by id, never by URL – the server substitutes the real links and drops any line whose link it cannot verify',
      'Provider-agnostic text AI – Groq (Llama, GPT-OSS), Anthropic, OpenAI or Google Gemini – switched in settings, with a connection test',
      'Covers from a photo library sorted by category, or generated by AI through Pollinations (Flux), Cloudflare Workers AI, Google Imagen or fal.ai',
      'Every Sunday the bot collects the week and builds a draft; the editor gets a preview in Telegram and publishes with one tap – now, in the default Monday-morning slot or at any time – with an optional heads-up before it goes out',
      '"Tea posts": standalone posts the AI writes in the channel’s own voice from a one-line topic, with a generated cover',
      'Telegram-native output: MarkdownV2 escaped automatically, captions and messages kept inside the 1024 / 4096-character limits, link previews instead of bare URLs',
      'Web admin with a health dashboard, pipeline and calendar, articles with their AI scores, sources, photo library, channel-reaction analytics and an operator guide in Russian',
      'Optional cross-posting of each digest to LinkedIn',
      'Self-hosted in Docker on a VPS behind Caddy with automatic TLS, push-to-deploy and daily database backups',
    ],
    result: `
      Putting the weekly digest together now comes down to reviewing a draft and
      one tap in Telegram: on Sunday the bot collects and ranks the week's fintech
      news, and by Monday morning the issue is on the channel. Editorial control
      stays with a person – the criteria are plain text the client edits, every
      score comes with its reason, and the model cannot put an invented story or
      link on the channel.
    `,
    image: '/projects/covers/teahouse-news-bot.webp?v=4',
    images: [
      '/projects/screenshots/teahouse/draft.jpg',
      '/projects/screenshots/teahouse/articles.jpg',
      '/projects/screenshots/teahouse/dashboard.jpg',
      '/projects/screenshots/teahouse/editorial.jpg',
      '/projects/screenshots/teahouse/compose.jpg',
    ],
    logo: '/projects/logos/teahouse.png',
  },

  {
    slug: 'bodybar',
    title: 'BodyBar',
    seoTitle: 'BodyBar – Fitness Membership Platform',
    category: 'Commerce',
    tech: ['Next.js', 'React', 'Framer Motion', 'Online payments', 'Custom admin panel'],
    services: ['web-platforms', 'ecommerce', 'payments'],
    description: 'Membership platform for the BodyBar method – barre, stretching and women’s plastique – with protected video courses, online payments and an admin panel the client runs alone.',
    metaDescription: 'Membership platform for the BodyBar barre and stretching method: protected video courses, online payments and an admin panel the client runs alone.',
    challenge: `
      Create a premium digital experience that captures the elegance and energy
      of the BodyBar method while handling protected video content, integrated
      payments, and full client-side content management.
    `,
    solution: [
      'Custom design with refined typography and graceful visual language',
      'Framer Motion animations for smooth, elegant page transitions',
      'Protected video delivery for exclusive training content',
      'Integrated payment systems for memberships and class bookings',
      'Custom-built admin panel for the client to manage content independently',
      'Mobile-first approach reflecting the on-the-go fitness audience',
    ],
    result: `
      A beautifully crafted platform that embodies BodyBar's philosophy of
      confidence, energy and harmony – giving clients a seamless experience
      from discovery to booking, while keeping content secure and easy to manage.
    `,
    image: '/projects/covers/bodybar.webp?v=4',
    images: [
      '/projects/screenshots/bodybar.jpg',
      '/projects/screenshots/bodybar-2.jpg',
      '/projects/screenshots/bodybar-3.jpg',
    ],
    logo: '/projects/logos/bodybar.png',
    link: 'https://bodybar.lv/',
    instagram: 'https://www.instagram.com/bodybar.lv/',
  },

  {
    slug: 'lepicur',
    title: 'Lepicur',
    seoTitle: 'Lepicur – Luxury Tableware E-commerce',
    category: 'Commerce',
    tech: ['WordPress', 'WooCommerce'],
    services: ['web', 'ecommerce'],
    description: 'Luxury crystal tableware and home interior boutique – Baccarat, Christofle, Daum, Lalique and Bernardaud – in a design-led storefront built for slow, considered browsing.',
    metaDescription: 'Luxury tableware boutique on WooCommerce – Baccarat, Christofle, Lalique – with brand-first browsing and a fast catalogue of thousands of pieces.',
    challenge: `
      Lepicur sells the most demanding brands in tableware – Baccarat, Lalique,
      Daum, Christofle, Bernardaud – to buyers who expect the online boutique to
      feel like the physical one. The site had to carry that positioning while
      still being a working store: fast, searchable, with a catalogue running
      into thousands of pieces.
    `,
    solution: [
      'Brand-led navigation and a brands section – customers here shop by house first, category second',
      'Restrained visual language: generous white space, editorial photography, a hero that sets tone rather than sells',
      'Top products and new arrivals rows, wishlist and product comparison for considered purchases',
      'Interior projects section that shows the pieces in situ and supports the studio\'s design work',
      'Delivery and free-shipping threshold stated up front, phone contact in the header for concierge-style questions',
      'WooCommerce catalogue tuned for performance despite heavy imagery, with newsletter capture',
    ],
    result: `
      A boutique that reads as luxury and works as a store: brand-first
      browsing, considered-purchase tools and a catalogue that stays fast under
      thousands of products – with the client managing every collection
      themselves.
    `,
    image: '/projects/covers/lepicur.webp?v=4',
    images: [
      '/projects/screenshots/lepicur.jpg',
      '/projects/screenshots/lepicur-2.jpg',
      '/projects/screenshots/lepicur-3.jpg',
    ],
    logo: '/projects/logos/lepicur.png',
    link: 'https://lepicur.com/',
    facebook: 'https://www.facebook.com/lepicur/',
    instagram: 'https://www.instagram.com/lepicur/',
    linkedin: 'https://www.linkedin.com/company/crystalboutique/',
  },

  {
    slug: 'institut-de-francais-nice',
    title: 'Institut de Français – Nice',
    seoTitle: 'Institut de Français Nice – School Website',
    category: 'Websites',
    tech: ['WordPress', 'WooCommerce', 'Multilingual'],
    services: ['web', 'multilingual'],
    description: 'Site for the Institut de Français language school in Nice – immersive programme structure, daily schedules and pricing by course length, with enrolment handled online.',
    metaDescription: 'Website for the Institut de Français in Nice: programme lengths, daily schedule, transparent fees and online enrolment for an immersion French school.',
    challenge: `
      The Institut de Français is a world-famous immersion school; the new Nice
      branch needed a site that sells a four-week total-immersion method to
      international students, explains a dense daily schedule and three
      programme lengths, and takes enrolments online – in a market where the
      school's reputation, not price, is the argument.
    `,
    solution: [
      'Programme structure made comparable at a glance: 2, 3 and 4 weeks (60, 90 and 120 hours) with what each includes',
      'Daily schedule laid out as mornings (expert-led classes and repeater sessions) and afternoons (animated learning sessions), so applicants see the intensity before they apply',
      'Transparent pricing per programme length, with what is and is not included',
      'Video hero and a location section that leans on the setting – a few steps from the Grand Hôtel, the Coulée Verte and the old town',
      'WooCommerce-backed application flow so enrolment and payment happen on the site',
      'Live Instagram feed and links to Facebook, Instagram and TikTok to show the school in session',
      'Multilingual WordPress build the school\'s team updates without a developer',
    ],
    result: `
      A site that carries the Institut's reputation into a new city: students
      can compare programmes, understand exactly how a day runs and enrol
      without email back-and-forth, while the school controls every text and
      price itself.
    `,
    image: '/projects/covers/institut-de-francais-nice.webp?v=4',
    images: [
      '/projects/screenshots/institut.jpg',
      '/projects/screenshots/institut-de-francais-nice-2.jpg',
      '/projects/screenshots/institut-de-francais-nice-3.jpg',
    ],
    logo: '/projects/logos/institut-de-francais-nice.png',
    link: 'https://institutdefrancais-nice.com/',
    facebook: 'https://www.facebook.com/institutdefrancaisnice',
    instagram: 'https://www.instagram.com/institutdefrancais_nice',
    tiktok: 'https://www.tiktok.com/@institutdefrancais_nice',
  },

  {
    slug: 'institut-de-francais-villefranche',
    title: 'Institut de Français – Villefranche',
    seoTitle: 'Institut de Français – Six-Language Website',
    updated: '2026-09-04',
    category: 'Websites',
    tech: ['WordPress', 'WooCommerce', 'Multilingual'],
    services: ['web', 'multilingual'],
    description: 'Website of the original Institut de Français in Villefranche-sur-Mer – a total-immersion French school with 55 years of history: method, eight levels, daily schedule, fees, accommodation and online enrolment, in six languages.',
    metaDescription: 'Six-language website of the Institut de Français, a total-immersion French school: method, levels, fees, accommodation and online enrolment.',
    challenge: `
      The Institut de Français has taught French by total immersion on the
      Riviera for more than 55 years, with press coverage and decades of
      testimonials to show for it. Its site had to carry that reputation to an
      international audience while answering every practical question a
      student asks before committing four weeks and €5,800 – method, levels, a
      typical day, meals, accommodation, calendar, even the weather – in the
      student's own language, and take the application online.
    `,
    solution: [
      'Programme built around the three intensive formats – 4 weeks / 160 h, 3 weeks / 120 h, 2 weeks / 80 h – with fees stated openly rather than on request',
      'The method explained the way the school teaches it: small groups, language laboratory and practical sessions, role plays, films and songs, continuous speaking, individual correction of characteristic errors, eight levels',
      'Everything a student wants to know before booking: daily schedule and meals, recreation and weather, teachers, the location in Villefranche-sur-Mer, accommodation, calendar',
      'Proof before the pitch: The New York Times and TIME coverage, Google reviews and testimonials, an Instagram feed straight from the classroom',
      'Application form and online enrolment on WooCommerce, plus newsletter capture',
      'Six languages – English, Russian, Ukrainian, German, Italian, Spanish – with hreflang so each market lands on its own version',
      'Cross-promotion of the new Nice school from the header, and a blog and FAQ aimed at the long-tail searches: learn French in France, French immersion courses',
    ],
    result: `
      A site that reads like the institution it represents: a prospective
      student can compare the three programmes, see what a day looks like,
      check fees and dates, read what the press and former students said, and
      apply – without a single email – in any of six languages. It also became
      the launch pad for the school's second campus in Nice.
    `,
    image: '/projects/covers/institut-de-francais-villefranche.webp?v=4',
    images: [
      '/projects/screenshots/institut-villefranche.jpg',
      '/projects/screenshots/institut-villefranche-3.jpg',
      '/projects/screenshots/institut-villefranche-2.jpg',
      '/projects/screenshots/institut-villefranche-4.jpg',
    ],
    logo: '/projects/logos/institut-de-francais-villefranche.png',
    link: 'https://www.institutdefrancais.com/',
    facebook: 'https://www.facebook.com/annexedefrancais',
    instagram: 'https://www.instagram.com/institutdefrancais/',
  },

  {
    slug: 'madsword-studios',
    title: 'MadSword Studios',
    seoTitle: 'MadSword Studios – Game Studio Website',
    updated: '2026-10-02',
    category: 'Websites',
    services: ['web'],
    description: 'Studio site for a mobile and VR game developer – a growing catalogue of iOS, Android and browser titles from TowerHex to Rigglebox VR, plus partnership and hiring sections.',
    metaDescription: 'Website for a mobile and VR game studio: a filterable catalogue of iOS, Android and browser titles, plus partnership and hiring sections.',
    challenge: `
      Showcase a game development studio's extensive portfolio and technical expertise
      while highlighting achievements and capabilities across mobile, VR, and multiplayer
      platforms to attract potential partners and clients.
    `,
    solution: [
      'Comprehensive game portfolio showcase with filtering by platform',
      'The studio’s track record put up front – 160+ games shipped and 20M+ downloads',
      'Their 8+ years in AAA mobile, VR and multiplayer work presented as the core of the pitch',
      'Expertise in performance optimization, game servers, payments and cross-platform development',
      'Clear presentation of studio capabilities and services',
      'Professional design reflecting gaming industry standards',
    ],
    result: `
      An impressive portfolio website that effectively communicates the studio's
      track record and technical capabilities, attracting partnerships and showcasing
      the breadth of game development expertise.
    `,
    image: '/projects/covers/madsword-studios.webp?v=4',
    images: [
      '/projects/screenshots/madsword.jpg',
      '/projects/screenshots/madsword-studios-2.jpg',
      '/projects/screenshots/madsword-studios-3.jpg',
    ],
    logo: '/projects/logos/madsword-studios.png',
    link: 'https://madswordstudios.com/',
    facebook: 'https://www.facebook.com/MadSwordStudio/',
    youtube: 'https://www.youtube.com/user/MadSwordStudio',
  },


  {
    slug: 'sensora',
    title: 'Sensora',
    seoTitle: 'Sensora – Cyber-Security Company Website',
    category: 'Websites',
    services: ['web'],
    description: 'Site for a Latvian cyber-security company – IT security services, cyber strategy, penetration testing and a security education platform, framed for a corporate buyer.',
    metaDescription: 'Website for a Latvian cyber-security company: security services, penetration testing and a security education platform, written for corporate buyers.',
    challenge: `
      Build trust and credibility for a cybersecurity services provider while
      clearly communicating expertise, certifications, and the comprehensive approach
      to information security that helps clients make informed decisions.
    `,
    solution: [
      'Group of professionals with unique real-life experience in different security areas',
      'Quality solutions to crucial security issues revealing existing and potential risks',
      'Team with genuine passion for information security and world-known certifications',
      'Continuous knowledge updates from conferences, news sites, and private sources',
      'Proactive client updates about latest vulnerabilities and security flaws',
      'Comprehensive services: Cyber strategy, Security education platform, Testing, VR training',
      'Clear 3-step process: Plan and Analyze, Evaluate and Manage, Remediate and Develop',
      '24/7/365 support and professional consulting services',
    ],
    result: `
      A professional cybersecurity platform that effectively communicates Sensora's
      expertise and commitment to client security, building trust through transparency
      and demonstrating the comprehensive approach to information security protection.
    `,
    image: '/projects/covers/sensora.webp?v=4',
    images: [
      '/projects/screenshots/sensora.jpg',
      '/projects/screenshots/sensora-2.jpg',
      '/projects/screenshots/sensora-3.jpg',
    ],
    link: 'https://sensora.lv/',
  },

  {
    slug: 'imun',
    title: 'Imun',
    seoTitle: 'Imun – Payment Gateway Marketing Site',
    category: ['Websites', 'Fintech'] ,
    tech: ['React', 'Vite'],
    services: ['web', 'consulting', 'payments'],
    description: 'Marketing site for a payment gateway provider – open banking, online acquiring, alternative payment methods and payouts, presented with a compliance-first tone.',
    challenge: `
      Create a professional, trustworthy online presence that communicates
      technical sophistication and security without overwhelming business clients
      with complexity.
    `,
    solution: [
      'Product structured around the four things merchants actually buy: open banking, online acquiring, alternative payment methods and payouts',
      'Clean, professional design emphasizing security and reliability',
      'Trust-building elements and compliance messaging throughout the funnel',
      'Structured information architecture that scales into technical documentation',
      'Fast single-page build so a technical audience never waits on a page load',
    ],
    result: `
      A credible and informative platform that effectively communicates Imun's
      fintech capabilities and builds confidence with enterprise clients.
    `,
    image: '/projects/covers/imun.webp?v=4',
    images: [
      '/projects/screenshots/imun.jpg',
      '/projects/screenshots/imun-2.jpg',
      '/projects/screenshots/imun-3.jpg',
    ],
    logo: '/projects/logos/imun.png',
    link: 'https://imungate.eu/',
  },



  {
    slug: 'ma-sunglasses',
    title: 'Ma Sunglasses',
    seoTitle: 'Ma Sunglasses – Online Sunglasses Store',
    category: 'Commerce',
    services: ['web', 'ecommerce'],
    description: 'Online sunglasses store built around a large catalogue – filterable browsing, clear product presentation and a checkout tuned for fast, repeat purchases.',
    challenge: `
      Present a wide assortment of products in a clear and user-friendly way
      without overwhelming the customer.
    `,
    solution: [
      'Structured product taxonomy',
      'Fast-loading catalogue pages',
      'Clear filtering and navigation',
      'Mobile-first UX',
    ],
    result: `
      A scalable online store that makes browsing a large catalogue intuitive
      and efficient.
    `,
    image: '/projects/covers/ma-sunglasses.webp?v=4',
    images: [
      '/projects/screenshots/masunglasses.jpg',
    ],
    facebook: 'https://www.facebook.com/masunglasses.eu/',
    instagram: 'https://www.instagram.com/masunglasses.eu/',
  },

  {
    slug: 'sunachates',
    title: 'Sunachates',
    seoTitle: 'Sunachates – Boutique Catalogue Site',
    category: 'Websites',
    services: ['web'],
    description: 'Boutique catalogue site with a strong visual identity – image-led layouts, a consistent editorial rhythm and a responsive grid that keeps the products in front.',
    challenge: `
      Showcase products in a visually rich way while keeping the interface
      clean and easy to explore.
    `,
    solution: [
      'Image-led layouts',
      'Minimal interface elements',
      'Consistent visual rhythm',
      'Responsive grid system',
    ],
    result: `
      A visually engaging catalogue that highlights products without
      distracting from content.
    `,
    image: '/projects/covers/sunachates.webp?v=4',
    images: [
      '/projects/screenshots/sunachates.jpg',
    ],
    facebook: 'https://www.facebook.com/sunachateskennel/',
  },

  {
    slug: 'pets-pro',
    title: 'Pets Pro',
    seoTitle: 'Pets Pro – Multilingual WooCommerce Pet Store',
    updated: '2026-10-23',
    category: 'Commerce',
    tech: ['WordPress', 'WooCommerce', 'WoodMart', 'Multilingual (EN/LV/RU)', 'Brevo', 'Meta Conversions API', 'Cloudflare'],
    services: ['web', 'ecommerce', 'multilingual', 'maintenance'],
    description: 'Riga pet store for dogs and cats, selling across Europe in English, Latvian and Russian – 370+ products, size guides and size-range links, rule-based upsells, moderated reviews with the dog’s breed and size, and parcel-locker labels printed straight from the order.',
    metaDescription: 'Pets Pro: WooCommerce pet store in EN, LV and RU – 370+ products, size guides, rule-based upsells, moderated reviews, parcel-locker labels from the order.',
    challenge: `
      Pets Pro started as a tidy WooCommerce storefront. As the catalogue grew
      past 370 products – raincoats and clothing in many sizes, beds, harnesses,
      care and hygiene – the shop had to sell in three languages across Europe,
      help owners choose the right size without writing in, raise the average
      order, and let a small team pack and ship parcels every day. All of it on
      the existing WordPress stack, without making the site slower.
    `,
    solution: [
      'The whole shop in English, Latvian and Russian – product names, descriptions, categories, attributes, e-mails and forms – on SitesPro Translate, our own multilingual plugin, replacing TranslatePress',
      'Product texts rewritten to one template (intro, features, how to use, specifications) and size guides transcribed from pictures into translated pop-ups',
      '"Looking for another size?" links between the size ranges of a model, built automatically from product names and stock',
      'Rule-based upsells under Add to cart and cross-sells in the cart for every product – a leash and harness next to a raincoat, refills next to a holder',
      'Subcategory chips above the product grid, filters that survive a language switch and a colour filter only where colours exist',
      'Reviews for registered customers only, held for moderation, with the dog’s name, breed and the size bought shown next to each review',
      'Omniva, Expresspasts and Smartposti parcel-locker shipping with labels printed from the order, and a "label printer" role that lets packing staff print labels without being able to change orders',
      'Free-shipping thresholds shown on every product, and a coupon pop-up that adds subscribers to Brevo with their language, so campaigns go out in the right one',
      'Speed work: page cache kept free of tracking cookies, self-hosted fonts, a lighter home slider, and the Meta Conversions API limited to purchases – that change alone takes 0.1–0.65 s off every uncached page',
    ],
    result: `
      A storefront that grew into a working retail system: owners find their
      size and the matching accessories on their own, every page reads naturally
      in three languages, reviews come with real context, and the team prints the
      day's parcel labels straight from the orders. We keep developing and
      maintaining the shop as the business grows.
    `,
    image: '/projects/covers/pets-pro.webp?v=5',
    images: [
      '/projects/screenshots/pets-pro.jpg?v=6',
      '/projects/screenshots/pets-pro-2.jpg?v=6',
      '/projects/screenshots/pets-pro-3.jpg?v=6',
    ],
    logo: '/projects/logos/pets-pro.png',
    link: 'https://pets-pro.eu/',
    instagram: 'https://www.instagram.com/pets_pro.eu',
    tiktok: 'https://www.tiktok.com/@petspro.eu',
    facebook: 'https://www.facebook.com/people/Pets-proeu/100095118016104/',
  },

  {
    slug: 'on-air-emotions',
    title: 'On Air Emotions',
    seoTitle: 'On Air Emotions – Event Agency Website',
    category: 'Websites',
    services: ['web'],
    description: 'Event agency catalogue built from modular content blocks – a flexible CMS structure that lets the team reshape their offering without touching the design.',
    challenge: `
      Present events and media content in a way that feels dynamic
      but remains structured.
    `,
    solution: [
      'Modular content sections',
      'Clear event hierarchy',
      'Strong contrast and typography',
      'Flexible CMS structure',
    ],
    result: `
      A dynamic yet controlled layout suitable for frequently changing content.
    `,
    image: '/projects/covers/on-air-emotions.webp?v=4',
    images: [
      '/projects/screenshots/onairemotions.jpg',
    ],
    link: 'https://onairemotions.com/',
    facebook: 'https://www.facebook.com/onairemotion',
    instagram: 'https://www.instagram.com/onairemotions/',
    tiktok: 'https://www.tiktok.com/@onairemotions.com',
  },



  {
    slug: 'goldberg',
    title: 'Goldberg',
    seoTitle: 'Goldberg – Dental Supplies Catalogue',
    category: 'Websites',
    tech: ['WordPress', 'WooCommerce', 'Multilingual'],
    services: ['web', 'multilingual'],
    description: 'Dental supplies catalogue for a Baltic distributor – endodontics, therapy, hygiene, orthodontics, implantology and instruments, organised so doctors find parts fast.',
    challenge: `
      A dental supplies distributor sells to an audience that knows exactly what
      it needs – a specific scaler tip, a probe, a particular brand of composite.
      The catalogue had to stay scannable across a wide technical range and three
      Baltic markets, without turning into a wall of part numbers, and the team
      had to be able to keep it current without a developer.
    `,
    solution: [
      'Category-first navigation across endodontics, therapy, hygiene, orthodontics, implantology and instruments',
      'Product cards that lead with the manufacturer reference, so professionals recognise the item at a glance',
      'Featured and popular product rows on the storefront for the fast-moving range',
      'Multilingual store covering the three Baltic markets the distributor serves',
      'WooCommerce back office so the client adds products, prices and categories independently',
      'Restrained, clinical visual language that keeps attention on the products',
    ],
    result: `
      A professional catalogue where a dentist gets from the homepage to the exact
      consumable in a couple of clicks, and where the distributor can expand the
      range across markets without touching the design or calling us.
    `,
    image: '/projects/covers/goldberg.webp?v=4',
    images: [
      '/projects/screenshots/goldberg.jpg',
      '/projects/screenshots/goldberg-2.jpg',
    ],
    logo: '/projects/logos/goldberg.png',
    link: 'https://goldberg.lv/',
    facebook: 'https://www.facebook.com/goldberg.lv',
    instagram: 'https://www.instagram.com/goldberg.dental',
    tiktok: 'https://www.tiktok.com/@goldberg.dental.latvia',
  },

  {
    slug: 'barberly',
    title: 'Barberly',
    seoTitle: 'Barberly – Barbershop Booking Website',
    category: 'Websites',
    services: ['web'],
    description: 'Barbershop website – classic barbering positioned as a premium experience, with services, the team, social proof and an online booking flow that works on a phone.',
    challenge: `
      Create an elegant booking-focused website that reflects the premium
      barbershop experience while making appointment scheduling simple and intuitive.
    `,
    solution: [
      'Crafted grooming experiences tailored to your style',
      'Streamlined booking system without payment complexity',
      'Modern design that honors traditional barbering heritage',
      'Clear service presentation and appointment flow',
    ],
    result: `
      A sophisticated website that captures the essence of classic barbering
      while providing a seamless booking experience for clients.
    `,
    image: '/projects/covers/barberly.webp?v=4',
    images: [
      '/projects/screenshots/barberly.jpg',
    ],
  },

  {
    slug: 'finnex',
    title: 'Finnex',
    seoTitle: 'Finnex – Manufacturing Product Catalogue',
    category: 'Websites',
    services: ['web'],
    description: 'Product catalogue for a manufacturing-focused brand – a simple visual language, fast-loading pages and navigation that keeps a wide range easy to scan.',
    challenge: `
      Present industrial products in a clean and approachable manner.
    `,
    solution: [
      'Simple visual language',
      'Focus on product imagery',
      'Straightforward navigation',
      'Fast-loading pages',
    ],
    result: `
      A practical catalogue that supports both marketing and sales use cases.
    `,
    image: '/projects/covers/finnex.webp?v=4',
    images: [
      '/projects/screenshots/finnex.jpg',
    ],
  },

  {
    slug: 'euc-one',
    title: 'EUC.ONE',
    seoTitle: 'EUC.ONE – Electric Unicycle Community App',
    own: true,
    category: ['Apps', 'Websites'],
    tech: ['Vite', 'Progressive Web App', 'Interactive maps'],
    services: ['web-platforms', 'multilingual'],
    description: 'Platform for electric unicycle riders – community content, routes and model data in an installable web app built to be used on a phone, mid-ride.',
    challenge: `
      Electric-unicycle riders in Latvia had their community scattered across
      Telegram chats: where to charge, whether it is worth riding today, which
      wheel to buy, where to learn. The brief was a single rider-built platform
      that works on a phone mid-ride, installs without an app store, and gives
      the community somewhere to add its own knowledge.
    `,
    solution: [
      'Spots map: chargers and riding spots nearby, searchable, with riders adding their own',
      'Weather widget that turns the forecast into a riding verdict – "Dry – go ride", chance of rain – for the rider\'s city',
      'Market for wheels and gear, with listings added by riders',
      'Community gallery, training with an instructor, and an FAQ for people who have not bought their first wheel yet',
      'Range calculator built in as a tool (see the EUC Calculator case)',
      'Installable progressive web app – Android and iOS straight from the browser, no store listing needed',
      'Telegram login and a Telegram group link, since that is where the community already lives',
      'English and Russian interface',
    ],
    result: `
      The community's scattered knowledge now has one home that works at the
      roadside: riders check the weather verdict, find a charger, add a spot or
      a listing, and install it like an app – all from a browser, in either
      language.
    `,
    image: '/projects/covers/euc-one.webp?v=4',
    images: [
      '/projects/screenshots/euc-one.jpg',
      '/projects/screenshots/euc-one-2.jpg',
      '/projects/screenshots/euc-one-3.jpg',
    ],
    logo: '/projects/logos/euc-one.png',
    link: 'https://euc.one/',
    facebook: 'https://www.facebook.com/euconeofficial',
    instagram: 'https://www.instagram.com/euc.one',
  },

  {
    slug: 'euc-calculator',
    title: 'EUC Calculator',
    seoTitle: 'EUC Calculator – Unicycle Range Calculator',
    own: true,
    category: 'Apps',
    tech: ['Vite', 'Progressive Web App', 'Client-side calculations'],
    services: ['web-platforms'],
    description: 'Interactive calculator for electric unicycle performance – a dark, data-first interface where inputs and results stay separated and every figure updates instantly.',
    challenge: `
      Range is the question every EUC buyer and rider asks, and the honest
      answer depends on a dozen variables – rider weight, speed, tyre pressure,
      temperature, riding style, battery degradation. The brief was a calculator
      that takes all of them and still feels like a single screen, not a
      spreadsheet.
    `,
    solution: [
      'Wheel selection from a preset list (with a custom option for any other wheel) that pre-fills battery capacity',
      'Riding parameters as toggles: riding style, tyre type, road surface, sitting or standing',
      'Sliders for rider weight, average speed, tyre pressure and air temperature, each with unit switches (kg/lbs, km/h/mph, bar/psi, °C/°F)',
      'Result shown two ways – expected range on a full battery and continuous ride time – with a relative range-quality indicator',
      'Every factor explained in plain language under the result, including how battery degradation is treated',
      'All calculation on the client, so results update instantly and the tool works inside the EUC.ONE progressive web app',
    ],
    result: `
      A calculator riders trust because it shows its work: move one slider and
      the range and ride time update instantly, with the assumptions written out
      rather than hidden – and it lives inside the EUC.ONE app, where the
      decision gets made.
    `,
    image: '/projects/covers/euc-calculator.webp?v=4',
    images: [
      '/projects/screenshots/euc-calculator.jpg',
      '/projects/screenshots/euc-calculator-2.jpg',
      '/projects/screenshots/euc-calculator-3.jpg',
    ],
    logo: '/projects/logos/euc-calculator.png',
    link: 'https://euc.one/calculator/',
    facebook: 'https://www.facebook.com/euconeofficial',
    instagram: 'https://www.instagram.com/euc.one',
  },

  {
    slug: 'ekobaltika',
    title: 'EkoBaltika',
    seoTitle: 'EkoBaltika – Services and Tools Web Shop',
    category: 'Commerce',
    tech: ['WordPress', 'WooCommerce', 'Multilingual'],
    services: ['web', 'ecommerce'],
    description: 'Laser cleaning of metal surfaces and CNC milling for wood and polymers, plus a tools web shop – services and products in one site, serving customers across Latvia.',
    challenge: `
      EkoBaltika does two different things – industrial services (laser cleaning
      of metal, CNC milling of wood and polymers) and retail of tools and car
      chemistry – for customers all over Latvia. One site had to sell both
      without confusing a workshop owner looking for a service quote with a
      hobbyist buying a wrench.
    `,
    solution: [
      'One homepage, two clear paths: services with a quick cost-estimate request, and the web shop with new arrivals and popular categories',
      'Product categories built for how customers search: tools for car repair, car chemistry, construction tools, metalworking tools',
      'Trust block that answers the practical questions first – work across all of Latvia, pay by card or invoice, delivery or on-site pickup, help choosing',
      'Service pages for laser cleaning and CNC milling with an individual-offer request form',
      'Customer accounts with registration, and client-service hours and phone in the header',
      'Multilingual WooCommerce build the team updates independently',
    ],
    result: `
      Services and retail now live on one domain without getting in each other's
      way: workshops request a laser-cleaning or milling quote in a minute,
      while shop customers browse, pay by card or invoice and pick up on site –
      and the team manages both from one WordPress back office.
    `,
    image: '/projects/covers/ekobaltika.webp?v=4',
    images: [
      '/projects/screenshots/ekobaltika.jpg',
      '/projects/screenshots/ekobaltika-2.jpg',
      '/projects/screenshots/ekobaltika-3.jpg',
    ],
    logo: '/projects/logos/ekobaltika.png',
    link: 'https://ekobaltika.lv/lv/',
    facebook: 'https://www.facebook.com/ekobaltika.lv',
  },

  {
    slug: 'bullu-laivas',
    title: 'Buļļu Laivas',
    seoTitle: 'Buļļu Laivas – SUP Shop, Rentals and Events',
    category: 'Commerce',
    tech: ['WordPress', 'WooCommerce', 'Multilingual'],
    services: ['web', 'ecommerce'],
    description: 'SUP and watersports shop – boards, paddles, wetsuits, clothing and gift cards, with a catalogue built for a seasonal range that turns over fast every summer.',
    challenge: `
      Buļļu Laivas is three businesses in one: Latvia's widest SUP board shop, a
      rental fleet (SUP, kayaks, jet skis, e-foil, motorboats) and a calendar of
      guided water events. The site had to sell boards, take rental bookings and
      fill event dates – all in a season that lasts a few months, on a phone, on
      the beach.
    `,
    solution: [
      'Shop-first homepage with the current sale, brand rows (Starboard, Shark, Gladiator, Aquatone, Yoloboard) and a "buy SUP" grid',
      'Rental section with per-hour pricing for every craft – SUP, jet ski, boats and kayaks, catamaran, e-foil, motorboats',
      'Events and corporate events with a calendar: sunrise SUP, river trips, group outings',
      'Guides that shorten the sales conversation – SUP board types and a "which size board should I choose" article, with "try before you buy" as the pitch',
      'Delivery rules in the top bar (free in Latvia above a threshold), gift cards, customer accounts',
      'Mobile layout with a persistent shop / cart / account bar, since most traffic arrives from the beach',
      'Multilingual WooCommerce catalogue the team restocks every spring',
    ],
    result: `
      One site now sells boards, books rentals and fills events for the season,
      and the guides answer the questions the team used to answer by phone.
      Everything is built for the mobile shopper who decides on the water, not
      at a desk.
    `,
    image: '/projects/covers/bullu-laivas.webp?v=4',
    images: [
      '/projects/screenshots/bullulaivas.jpg',
      '/projects/screenshots/bullu-laivas-2.jpg',
      '/projects/screenshots/bullu-laivas-3.jpg',
    ],
    logo: '/projects/logos/bullu-laivas.png',
    link: 'https://www.bullulaivas.lv/',
    facebook: 'https://www.facebook.com/bullulaivas/',
    instagram: 'https://www.instagram.com/bullu_laivas/',
    tiktok: 'https://www.tiktok.com/@bullu_laivas',
    youtube: 'https://www.youtube.com/channel/UCDurFuw59Rdw3_vcfk6ZJJw',
  },


  

  {
    slug: 'offshore-license',
    title: 'Offshore License',
    seoTitle: 'Offshore License – Corporate Services Website',
    updated: '2026-10-02',
    category: 'Fintech',
    tech: ['Bitrix', 'Multilingual'],
    services: ['web', 'consulting'],
    description: 'Trustworthy turnkey partner for offshore and onshore business setup with offices in London, Hong Kong, Cyprus, Prague and Riga.',
    challenge: `
      Establish credibility and trust for a complex financial services provider
      while clearly communicating expertise across multiple jurisdictions and
      specialized licensing requirements.
    `,
    solution: [
      'Company formation and corporate services',
      'Licensing for Forex, crypto businesses and financial intermediaries',
      'Assistance with banking and merchant services',
      'Accounting and Audit services',
      'Turnkey setup for Forex and crypto platforms',
      'Highlighting highly experienced staff and strong technological base',
      'Emphasizing wide partner network and broad geographical presence',
      'Clear service categorization and professional presentation',
    ],
    result: `
      A professional platform that effectively communicates Offshore License's
      comprehensive capabilities and international reach, building trust with
      clients seeking complex financial and corporate services.
    `,
    image: '/projects/covers/offshore-license.webp?v=4',
    images: [
      '/projects/screenshots/offshorelicense.jpg',
      '/projects/screenshots/offshore-license-2.jpg',
      '/projects/screenshots/offshore-license-3.jpg',
    ],
    link: 'https://www.offshorelicense.com/',
    facebook: 'https://www.facebook.com/OffshorelicenseLTD/',
    linkedin: 'https://www.linkedin.com/company/offshorelicense-ltd',
  },

  {
    slug: 'wellton',
    title: 'Wellton',
    seoTitle: 'Wellton – Spa Gift Card Shop',
    category: 'Commerce',
    tech: ['WordPress', 'WooCommerce', 'Multilingual'],
    services: ['web', 'ecommerce'],
    description: 'Gift card shop for Wellton Hotels & Spa in Riga – SPA zones, massages and memberships sold as vouchers, with a purchase flow that still feels like giving a gift.',
    challenge: `
      Create an elegant and user-friendly platform for selling premium wellness
      vouchers that balances the luxurious brand identity with straightforward
      e-commerce functionality, while making the purchase process feel like a
      gift experience.
    `,
    solution: [
      'Premium, relaxing design aesthetic reflecting SPA experience',
      'Clear categorization of wellness offerings (SPA zones, massages, memberships)',
      'Easy-to-use voucher selection and purchase flow',
      'Gift-friendly presentation and flexible pricing options',
      'Trust-building elements highlighting professional service and premium facilities',
      'Mobile-optimized shopping experience',
    ],
    result: `
      A beautiful e-commerce platform that successfully sells wellness experiences
      online, making it easy for customers to purchase premium SPA vouchers as
      gifts or for personal use, while maintaining the luxurious Wellton brand
      identity.
    `,
    image: '/projects/covers/wellton.webp?v=4',
    images: [
      '/projects/screenshots/wellton.jpg',
      '/projects/screenshots/wellton2.png',
      '/projects/screenshots/wellton-2.jpg',
    ],
    logo: '/projects/logos/wellton.png',
    link: 'https://shop.wellton.com/',
    facebook: 'https://www.facebook.com/welltonhotels/',
    instagram: 'https://www.instagram.com/wellton_hotels/',
  },

  {
    slug: 'window-pros',
    title: 'Bay Area Window Pros',
    seoTitle: 'Bay Area Window Pros – Window Dealer Website',
    updated: '2026-10-02',
    category: 'Websites',
    tech: ['OctoberCMS', 'Laravel'],
    services: ['web'],
    description: 'Window and door replacement across the Bay Area – a factory-authorised dealer’s catalogue by brand, material and style, with financing options and free estimates.',
    challenge: `
      Build trust and credibility for a service-based business while showcasing
      extensive product variety, manufacturer partnerships, and installation expertise
      to convert visitors into qualified leads.
    `,
    solution: [
      'Large variety of styles, sizes and colors to transform home design',
      'Partnerships with highest quality manufacturers ensuring best dealer prices',
      'Guaranteed customer service with extensive product knowledge',
      'The installers’ 20+ years of experience made a headline argument',
      'Custom design approach meeting specific project requirements',
      'HOA and city approval assistance for compliance',
      'Clear 4-step process from quote to project completion',
      'The company’s own numbers as proof – 5,000+ jobs and 45,000+ windows installed',
    ],
    result: `
      A professional service website that effectively communicates expertise and
      reliability, generating qualified leads through free quote requests while
      building confidence in the installation process.
    `,
    image: '/projects/covers/window-pros.webp?v=4',
    images: [
      '/projects/screenshots/windowspros.jpg',
      '/projects/screenshots/window-pros-2.jpg',
      '/projects/screenshots/window-pros-3.jpg',
    ],
    link: 'https://bayareawindowpros.com/',
  },

  {
    slug: 'senso-projects',
    title: 'Senso Projects',
    seoTitle: 'Senso Projects – Interior Design Website',
    category: 'Websites',
    tech: ['React', 'Vite'],
    services: ['web'],
    description: 'Complete design solutions from initial concept to final installation, handling every aspect of interior transformation with expertise and care.',
    challenge: `
      Create a professional website for an interior design and renovation company
      that showcases their comprehensive service offerings, international expertise,
      and structured project approach while building trust with potential clients.
    `,
    solution: [
      'Interior design services with 3D visualization and rendering',
      'Full renovation and demolition project implementation',
      'Professional electrical installation by certified electricians',
      'Expert plumbing works from design consultation to installation',
      'Custom furniture including kitchens, wardrobes, and built-ins',
      'Finishing works: painting, plastering, floor restoration, lighting',
      'Clear 5-step process from consultation to implementation',
      'International expertise with specialized services in Italy',
    ],
    result: `
      A sophisticated website that effectively communicates Senso Projects'
      comprehensive interior design and renovation capabilities, highlighting
      their structured approach and international experience to attract
      discerning clients seeking quality transformations.
    `,
    image: '/projects/covers/senso-projects.webp?v=4',
    images: [
      '/projects/screenshots/sensoprojects.jpg',
      '/projects/screenshots/senso-projects-2.jpg',
    ],
    link: 'https://www.sensoprojects.com/',
  },

  {
    slug: 'reppy',
    title: 'Reppy',
    seoTitle: 'Reppy – Offline-first Workout Tracker',
    own: true,
    category: 'Apps',
    tech: ['Mobile app', 'Offline-first architecture', 'Cross-device sync'],
    services: ['web-platforms'],
    description: 'Free, offline-first workout tracker that puts you in control. Track exercises, sets, reps, and weights – even without internet.',
    challenge: `
      Most fitness apps are bloated with ads, require constant internet connection,
      and lock basic features behind paywalls. Users lose their workout data when
      switching devices or lose motivation without seeing their progress.
    `,
    solution: [
      'Offline-first architecture for uninterrupted training anywhere',
      'Track exercises, sets, reps, and weights without internet',
      'Share workouts with friends and view detailed progress charts',
      'Export your data anytime – you own your fitness history',
      'No ads, no subscriptions, no data selling',
      'Cross-device sync when online, always available offline',
    ],
    result: `
      A clean, fast fitness companion that works anywhere. Your data syncs across
      devices when online, stays available when offline, and belongs to you.
      Train smarter, track progress, and stay motivated – completely free.
    `,
    image: '/projects/covers/reppy.webp?v=4',
    images: [
      '/projects/screenshots/reppy/workout-list.jpg',
      '/projects/screenshots/reppy/workout-detail.jpg',
      '/projects/screenshots/reppy/workouts.jpg',
      '/projects/screenshots/reppy/progress.jpg',
      '/projects/screenshots/reppy/feature-graphic.jpg',
    ],
    googlePlay: '',
  },

  {
    slug: 'balticaqua',
    title: 'Baltic Aqua',
    seoTitle: 'Baltic Aqua – Water Treatment Website',
    updated: '2026-10-02',
    category: 'Websites',
    tech: ['Next.js', 'React', 'Multilingual'],
    services: ['web', 'multilingual'],
    description: 'Kinetico water treatment systems for homes and businesses in Latvia – softeners, drinking water filters and full filtration, sold with installation and consultation.',
    challenge: `
      Establish a strong digital presence for a well-established water treatment
      company, clearly communicating decades of expertise and a wide range of
      services while making it easy for customers to find the right solution.
    `,
    solution: [
      'Custom-built admin panel for independent content management',
      'Clear service categorization: purification, softening, filtration',
      'Trust built around the company’s 20+ years in water treatment',
      'Latvia-wide service coverage with installation and maintenance info',
      'Mobile-optimized layout for on-the-go customer inquiries',
      'SEO-friendly structure for local search visibility',
    ],
    result: `
      A professional, easy-to-manage website that reinforces BalticAqua's
      market authority and makes it simple for customers across Latvia to
      explore solutions and request service.
    `,
    image: '/projects/covers/balticaqua.webp?v=4',
    images: [
      '/projects/screenshots/balticaqua.jpg',
      '/projects/screenshots/balticaqua-2.jpg',
      '/projects/screenshots/balticaqua-3.jpg',
    ],
    logo: '/projects/logos/balticaqua.png',
    link: 'https://balticaqua.lv/',
  },

];

/**
 * The case studies in a site's language. Latvian text comes from
 * projects.lv.ts; everything else — images, links, stack, order — is shared.
 */
export function projectsFor(locale: Locale): Project[] {
  if (locale === 'en') return projects;
  return projects.map((p) => ({ ...p, ...projectsLv[p.slug] }));
}
