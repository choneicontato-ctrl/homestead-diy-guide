import fs from 'fs';
import path from 'path';

const outDir = path.resolve('dist');
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

// ============================================================
// THEME & PORTAL CONFIG (Master Portal Template — Niche #7)
// ============================================================
const THEME = {
  siteName: 'Homestead DIY Guide',
  siteUrl: 'https://homestead-diy-guide.pages.dev',
  tagline: 'Independent Off-Grid Living, Backyard Gardening, Woodworking & Preparedness Reviews (US)',
  adsenseId: 'ca-pub-9496112845527598',
  ga4Id: 'G-9NT38RN3SY',
  indexNowKey: '4f8a2c9e1b7d3a6f5e0c8d2a9b4e7f1c',
  colors: {
    primary: '#166534',
    primaryDark: '#14532d',
    secondary: '#1c1917',
    accent: '#b45309',
    background: '#fafaf9',
    surface: '#ffffff',
    text: '#1c1917',
    muted: '#57534e',
    border: '#e7e5e4',
    success: '#15803d',
    highlight: '#f0fdf4'
  }
};

const CATEGORIES = [
  'All',
  'Off-Grid Water & Power',
  'Backyard Gardening & Herbs',
  'Home Preparedness & Survival',
  'Woodworking & DIY Plans'
];

const PRODUCTS = [
  {
    slug: 'josephs-well-water-guide-review',
    name: "Joseph's Well Water System Guide",
    category: 'Off-Grid Water & Power',
    badge: 'Printed Book',
    format: 'Printed Book · Off-Grid Water',
    image: 'https://www.digistore24-app.com/pb/img/merchant_1598075/image/product/QDX17G0N.png',
    summary: 'Printed handbook presenting a DIY off-grid water-generation approach designed for homesteaders, preppers, and households planning for drought resilience.',
    highlights: ['Physical printed book format for offline reference', 'Tailored to homesteading, green energy, and drought preparedness', 'Verify current shipping options and guarantee terms on the official page'],
    url: 'https://uswaterrevolution.com/#aff=EduardoRodrigues'
  },
  {
    slug: 'medicinal-garden-kit-review',
    name: 'Medicinal Garden Kit',
    category: 'Backyard Gardening & Herbs',
    badge: 'Physical Kit',
    format: 'Seed Kit · Backyard Herbs',
    image: 'https://www.digistore24-app.com/pb/img/merchant_982786/image/product/XMOVSTQF.png',
    summary: 'Physical deliverable seed kit focused on growing traditional medicinal plants at home for backyard gardening and household self-reliance.',
    highlights: ['Physical seed kit delivered directly to your door', 'Built for beginner and intermediate backyard gardeners', 'Check seed varieties and planting instructions on the official site'],
    url: 'https://medicinalseedkit.com/kit/#aff=EduardoRodrigues'
  },
  {
    slug: 'the-self-sufficient-backyard-review',
    name: 'The Self-Sufficient Backyard',
    category: 'Backyard Gardening & Herbs',
    badge: 'Homestead Classic',
    format: 'Printed Book · Homesteading',
    image: 'https://www.digistore24-app.com/pb/img/merchant_972962/image/product/CB0AV3HH.png',
    summary: 'Printed homesteading book covering small-space food production, off-grid projects, backyard gardening, DIY builds, and everyday self-sufficiency.',
    highlights: ['Covers practical small-property and suburban homestead projects', 'Printed edition ideal for keeping in a workshop or home library', 'Review table of contents and delivery details on the official site'],
    url: 'https://independentbackyard.com/my-book/#aff=EduardoRodrigues'
  },
  {
    slug: 'beginners-guide-to-woodworking-hand-tools-review',
    name: "The Beginner's Guide to Woodworking with Hand Tools",
    category: 'Woodworking & DIY Plans',
    badge: 'Hand Tools DIY',
    format: 'Digital Ebook · Woodworking',
    image: 'https://www.digistore24-app.com/pb/img/merchant_4776295/image/product/L3TC3BCJ.png',
    summary: 'Apartment-friendly digital woodworking guide built around hand tools, helping beginners build practical furniture projects without a full workshop or heavy power tools.',
    highlights: ['Designed for small spaces, garages, and apartments', 'Focuses on essential hand tools rather than costly machinery', 'Instant digital access via the official publisher page'],
    url: 'http://www.betterdailyguide.site/ds24/the-beginners-guide-to-woodworking#aff=EduardoRodrigues'
  },
  {
    slug: 'teds-woodworking-plans-review',
    name: 'TedsWoodworking DIY Plans',
    category: 'Woodworking & DIY Plans',
    badge: 'Digital Plans',
    format: 'Digital Download · Blueprints',
    image: 'https://www.digistore24-app.com/pb/img/merchant_5942011/image/product/LI15XEMK.png',
    summary: 'Digital woodworking plans package created for DIY builders, hobbyists, and craft enthusiasts looking for step-by-step project blueprints.',
    highlights: ['Downloadable woodworking blueprints and project diagrams', 'Suitable for home workshops, sheds, and outdoor DIY builds', 'Confirm included plan list and access terms on the official page'],
    url: 'https://feelbetter-today.com/teds-diy-plan/#aff=EduardoRodrigues'
  },
  {
    slug: 'the-5-minute-garden-review',
    name: 'The 5-Minute Garden',
    category: 'Backyard Gardening & Herbs',
    badge: 'Small Space',
    format: 'Digital Ebook · Urban Gardening',
    image: 'https://www.digistore24-app.com/pb/img/merchant_4776295/image/product/RPALKEVF.png',
    summary: 'Digital gardening system aimed at beginners, urban preppers, and families wanting to grow fresh food in compact spaces with low daily upkeep.',
    highlights: ['Streamlined daily routine for busy households', 'Adaptable to patios, balconies, and compact backyards', 'Check digital download format and refund terms on the official page'],
    url: 'http://www.betterdailyguide.site/ds24/5-minute-garden#aff=EduardoRodrigues'
  },
  {
    slug: 'anti-looter-kit-review',
    name: 'Anti-Looter Preparedness Kit',
    category: 'Home Preparedness & Survival',
    badge: 'Physical Kit',
    format: 'Deliverable Kit · Home Security',
    image: 'https://www.digistore24-app.com/pb/img/merchant_4214548/image/product/UT366CTB.png',
    summary: 'Physical emergency preparedness deliverable kit designed for homeowners focused on property readiness and emergency contingency planning.',
    highlights: ['Physical kit shipped directly from the official vendor', 'Focused on practical emergency and home preparedness', 'Inspect full kit contents and shipping policy on the official website'],
    url: 'https://www.antilooter-kit.com/main#aff=EduardoRodrigues'
  },
  {
    slug: 'davids-shield-emp-preparedness-review',
    name: "David's Shield Preparedness Book",
    category: 'Home Preparedness & Survival',
    badge: 'Printed Book',
    format: 'Printed Book · Grid Readiness',
    image: 'https://www.digistore24-app.com/pb/img/merchant_1597879/image/product/3I4SOCGG.png',
    summary: 'Hard-copy survival and grid-collapse readiness handbook centered on EMP preparedness and protecting essential household electronics.',
    highlights: ['Printed manual readable without power or internet access', 'Focused on power-grid disruption and EMP preparedness basics', 'Review chapter overview and return policy on the official site'],
    url: 'https://thedavidsshield.com/d/daff/#aff=EduardoRodrigues'
  },
  {
    slug: 'easy-diy-power-plan-review',
    name: 'Easy DIY Power Plan',
    category: 'Off-Grid Water & Power',
    badge: 'Backup Energy',
    format: 'Digital Ebook · DIY Power',
    image: 'https://www.digistore24-app.com/pb/img/merchant_3570308/image/product/QQ40O3CI.jpg',
    summary: 'Digital DIY green-energy and backup power planning guide built for homeowners interested in off-grid electricity projects and emergency power resilience.',
    highlights: ['Covers DIY backup power concepts for home and workshop', 'Digital blueprint format for immediate download', 'Verify materials list and safety requirements on the official site'],
    url: 'https://easydiypowerplan4all.com/index_dg24/#aff=EduardoRodrigues'
  },
  {
    slug: 'water-freedom-system-review',
    name: 'Water Freedom System',
    category: 'Off-Grid Water & Power',
    badge: 'Printed Book',
    format: 'Printed Book · Water Converter',
    image: 'https://www.digistore24-app.com/pb/img/merchant_982345/image/product/XDV2K95Z.png',
    summary: 'Printed off-grid water guide presenting a DIY atmospheric water-converter concept for emergency preparedness and self-reliant households.',
    highlights: ['Physical book tailored to emergency water resilience', 'Geared toward preppers and off-grid homesteaders', 'Check official vendor page for materials overview and guarantee'],
    url: 'https://getwaterfreedomsystem.com/index-auto-vturb-cinematic-pbs-lead-2.html#aff=EduardoRodrigues'
  },
  {
    slug: 'aqua-tower-diy-water-guide-review',
    name: 'Aqua Tower DIY Water Guide',
    category: 'Off-Grid Water & Power',
    badge: 'Digital Guide',
    format: 'Digital Download · Off-Grid Water',
    image: 'https://www.digistore24-app.com/pb/img/merchant_5823371/image/product/CXUEK5LF.png',
    summary: 'Digital off-grid water-generation guide designed for homesteaders and preparedness-minded households looking for DIY water storage and collection concepts.',
    highlights: ['Instant digital download for DIY off-grid planning', 'Focused on household water resilience during dry spells', 'Confirm build scope and refund policy on the official checkout'],
    url: 'https://www.checkout-ds24.com/redir/732876/EduardoRodrigues/'
  },
  {
    slug: 'backyard-healing-herbs-book-review',
    name: 'Backyard Healing Herbs Book',
    category: 'Backyard Gardening & Herbs',
    badge: '260-Page Book',
    format: 'Printed Book · Herbal Gardening',
    image: 'https://www.digistore24-app.com/pb/img/merchant_1762694/image/product/PDIBR76E.png',
    summary: '260-page printed book focused on cultivating traditional backyard herbs and preparing practical herbal infusions and household applications.',
    highlights: ['Comprehensive 260-page physical reference book', 'Covers backyard cultivation of common traditional herbs', 'Informational gardening reference — verify shipping on official page'],
    url: 'https://www.digistore24.com/redir/454227/EduardoRodrigues/'
  },
  {
    slug: 'pocket-farm-food-system-review',
    name: 'Pocket Farm Food Guide',
    category: 'Backyard Gardening & Herbs',
    badge: 'Food Resilience',
    format: 'Digital Ebook · Micro-Farming',
    image: 'https://www.digistore24-app.com/pb/img/merchant_1907278/image/product/9JT3SKMD.png',
    summary: 'Digital home food-production guide presenting compact growing methods designed to help households build steady backyard or small-space food reserves.',
    highlights: ['Designed for compact home food production', 'Digital guide accessible immediately after checkout', 'Review space and supply requirements on the official site'],
    url: 'https://www.mypocketfarm.com/pf/vsl/index.php#aff=EduardoRodrigues'
  },
  {
    slug: 'homesteaders-handbook-review',
    name: 'Homesteaders Handbook',
    category: 'Home Preparedness & Survival',
    badge: 'Print + Digital',
    format: 'Book + Digital · Homesteading',
    image: 'https://www.digistore24-app.com/pb/img/merchant_2720223/image/product/QSISNW0O.png',
    summary: 'Physical and digital homesteading reference covering self-reliant skills, property preparedness, and foundational off-grid living habits.',
    highlights: ['Combines printed reference copy with digital access', 'Covers practical homesteading and preparedness fundamentals', 'Verify current bundle details on the official vendor website'],
    url: 'https://digi.homesteadingbook.com/#aff=EduardoRodrigues'
  },
  {
    slug: 'lost-frontier-handbook-review',
    name: 'Lost Frontier Handbook',
    category: 'Home Preparedness & Survival',
    badge: 'Frontier Skills',
    format: 'Printed Book · Self-Reliance',
    image: 'https://www.digistore24-app.com/pb/img/merchant_980730/image/product/YGJF2J6J.png',
    summary: 'Printed frontier self-reliance and preparedness handbook covering historical survival skills, food preservation concepts, and household readiness.',
    highlights: ['Inspired by traditional frontier self-reliance practices', 'Printed offline format for emergency reference shelves', 'Check current edition and refund terms on the official page'],
    url: 'https://www.lostfrontierhandbook.net/vsl/index_ds24.php#aff=EduardoRodrigues'
  }
];

const UPDATED_AT = new Date().toISOString().split('T')[0];
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const extraArticles = fs.existsSync('articles.json') ? JSON.parse(fs.readFileSync('articles.json', 'utf8')) : [];

const cssVars = `:root{
  --color-primary:${THEME.colors.primary};
  --color-primary-dark:${THEME.colors.primaryDark};
  --color-secondary:${THEME.colors.secondary};
  --color-accent:${THEME.colors.accent};
  --color-background:${THEME.colors.background};
  --color-surface:${THEME.colors.surface};
  --color-text:${THEME.colors.text};
  --color-muted:${THEME.colors.muted};
  --color-border:${THEME.colors.border};
  --color-success:${THEME.colors.success};
  --color-highlight:${THEME.colors.highlight};
}`;

const layout = (title, desc, canonical, bodyHtml, extraSchema = '') => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:type" content="website" />
  <meta name="p:domain_verify" content="a6828acd65335c6022b7104037225c99" />
  <meta name="google-site-verification" content="ykKJG_ia--MXlgVjE9WdEIVYh3yw3YnrN5ENlqCPX0E" />
  <meta name="msvalidate.01" content="088DE7E39F115B8D192E6809D85F0D91" />
  <link rel="canonical" href="${THEME.siteUrl}${canonical === '/' ? '/' : canonical.replace(/\.html$/, '')}" />
  <link rel="alternate" type="application/rss+xml" title="${esc(THEME.siteName)} RSS" href="${THEME.siteUrl}/rss.xml" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: THEME.siteName,
    url: THEME.siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${THEME.siteUrl}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  })}</script>
  ${extraSchema}
  <style>
    ${cssVars}
    body { background:var(--color-background); color:var(--color-text); font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif; }
    .btn-primary { background:var(--color-primary); color:#fff; transition:background .2s,transform .2s; }
    .btn-primary:hover { background:var(--color-primary-dark); transform:translateY(-1px); }
    .cat-pill.active { background:var(--color-primary); color:#fff; border-color:var(--color-primary); }
  </style>
  <script async src="https://www.googletagmanager.com/gtag/js?id=${THEME.ga4Id}"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${THEME.ga4Id}');</script>
</head>
<body class="antialiased">
  <header class="sticky top-0 z-50 bg-[var(--color-surface)] border-b border-[var(--color-border)] shadow-sm">
    <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
      <a href="/" class="font-extrabold text-xl tracking-tight text-[var(--color-primary)]">🌲 ${esc(THEME.siteName)}</a>
      <div class="hidden md:flex flex-1 max-w-md relative">
        <input id="searchBox" type="search" placeholder="Search DIY plans, homestead books, off-grid guides..." class="w-full pl-4 pr-4 py-2 text-sm border border-[var(--color-border)] rounded-full bg-[var(--color-background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
      </div>
      <nav class="flex items-center gap-4 text-xs font-semibold text-[var(--color-muted)]">
        <a href="/#catalog" class="hover:text-[var(--color-primary)]">Reviews</a>
        <a href="/#guides" class="hover:text-[var(--color-primary)]">DIY Guides</a>
        <a href="/disclosure" class="hover:text-[var(--color-primary)]">Disclosure</a>
      </nav>
    </div>
    <div class="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div class="max-w-7xl mx-auto px-4 py-2 flex gap-2 overflow-x-auto text-xs font-semibold">
        ${CATEGORIES.map((c, i) => `<button onclick="filterCat('${esc(c).replace(/'/g, "\\'")}', this)" class="cat-pill ${i === 0 ? 'active' : ''} whitespace-nowrap px-3 py-1.5 rounded-full border border-[var(--color-border)]">${esc(c)}</button>`).join('')}
      </div>
    </div>
  </header>

  <main class="max-w-7xl mx-auto px-4 py-6">${bodyHtml}</main>

  <footer class="bg-[var(--color-surface)] border-t border-[var(--color-border)] mt-12 py-10 text-xs text-[var(--color-muted)]">
    <div class="max-w-7xl mx-auto px-4 grid sm:grid-cols-3 gap-8">
      <div>
        <strong class="text-sm text-[var(--color-text)]">${esc(THEME.siteName)}</strong>
        <p class="mt-2 leading-relaxed">${esc(THEME.tagline)}. Informational editorial reviews only — always verify local building codes, safety guidelines, and official vendor terms before starting any DIY or off-grid project.</p>
      </div>
      <div>
        <strong class="text-sm text-[var(--color-text)]">Categories</strong>
        <ul class="mt-2 space-y-1">${CATEGORIES.slice(1).map((c) => `<li><a href="/#catalog" class="hover:text-[var(--color-primary)]">${esc(c)}</a></li>`).join('')}</ul>
      </div>
      <div>
        <strong class="text-sm text-[var(--color-text)]">Transparency &amp; Legal</strong>
        <ul class="mt-2 space-y-1">
          <li><a href="/disclosure">Affiliate Disclosure</a></li>
          <li><a href="/privacy">Privacy Policy</a></li>
          <li><a href="/terms">Terms of Use</a></li>
          <li><a href="/rss.xml">RSS Feed</a></li>
        </ul>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-[var(--color-border)] text-center">© 2026 ${esc(THEME.siteName)} · Independent Homestead &amp; DIY Portal · Updated ${UPDATED_AT}</div>
  </footer>

  <script>
    let activeCat = 'All';
    function filterCat(c, btn) {
      activeCat = c;
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      if (btn) btn.classList.add('active');
      applyFilters();
    }
    function applyFilters() {
      const q = (document.getElementById('searchBox')?.value || '').toLowerCase();
      document.querySelectorAll('.prod-card').forEach(card => {
        const okC = activeCat === 'All' || card.dataset.cat === activeCat;
        const okQ = !q || card.dataset.name.includes(q);
        card.style.display = okC && okQ ? '' : 'none';
      });
    }
    document.getElementById('searchBox')?.addEventListener('input', applyFilters);
  </script>
</body>
</html>`;

const guidesSection = extraArticles.length ? `
  <section id="guides" class="mb-10">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-extrabold border-l-4 border-[var(--color-accent)] pl-3">Editorial Homesteading &amp; DIY Buying Guides</h2>
    </div>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      ${extraArticles.slice(0, 9).map((a) => `
      <a href="/${esc(a.slug)}" class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-5 shadow-sm hover:border-[var(--color-primary)] transition flex flex-col justify-between">
        <div>
          <span class="text-[11px] font-bold uppercase text-[var(--color-accent)]">DIY Guide · ${esc(a.publishedAt)}</span>
          <h3 class="text-base font-bold mt-1 mb-2 text-[var(--color-text)]">${esc(a.title)}</h3>
          <p class="text-xs text-[var(--color-muted)] leading-relaxed">${esc(a.description)}</p>
        </div>
        <span class="mt-4 text-xs font-bold text-[var(--color-primary)]">Read full guide →</span>
      </a>`).join('')}
    </div>
  </section>` : '';

const homeHtml = `
  <section class="grid lg:grid-cols-3 gap-5 mb-10">
    <a href="/${PRODUCTS[0].slug}" class="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-md group min-h-[300px] flex items-end bg-stone-900">
      <img src="${PRODUCTS[0].image}" alt="${esc(PRODUCTS[0].name)}" class="absolute inset-0 w-full h-full object-contain p-8 opacity-90 group-hover:scale-105 transition duration-500" />
      <div class="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/55 to-transparent"></div>
      <div class="relative p-6 text-white">
        <span class="inline-block bg-[var(--color-primary)] text-xs font-bold px-2.5 py-1 rounded mb-2">${esc(PRODUCTS[0].category)}</span>
        <h1 class="text-2xl sm:text-4xl font-extrabold mb-2">Off-Grid Homestead, Gardening &amp; DIY Reviews (2026)</h1>
        <p class="text-sm text-stone-200 max-w-xl">Independent overviews of top-searched US homesteading books, backyard seed kits, woodworking blueprints, and home preparedness guides.</p>
      </div>
    </a>
    <div class="grid gap-4">
      ${PRODUCTS.slice(1, 3).map((p) => `
      <a href="/${p.slug}" class="relative rounded-2xl overflow-hidden shadow-sm group min-h-[140px] flex items-end bg-stone-900">
        <img src="${p.image}" alt="${esc(p.name)}" loading="lazy" class="absolute inset-0 w-full h-full object-contain p-4 opacity-90 group-hover:scale-105 transition duration-500" />
        <div class="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/50 to-transparent"></div>
        <div class="relative p-4 text-white">
          <span class="text-[11px] font-bold uppercase text-emerald-300">${esc(p.badge)} · ${esc(p.category)}</span>
          <h2 class="text-lg font-bold">${esc(p.name)} Review</h2>
        </div>
      </a>`).join('')}
    </div>
  </section>

  <section id="catalog" class="mb-10">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-extrabold border-l-4 border-[var(--color-primary)] pl-3">Featured Homestead &amp; DIY Reviews (${PRODUCTS.length} Verified Guides &amp; Kits)</h2>
    </div>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      ${PRODUCTS.map((p) => `
      <article class="prod-card bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between" data-cat="${esc(p.category)}" data-name="${esc((p.name + ' ' + p.category + ' ' + p.format + ' ' + p.summary).toLowerCase())}">
        <div>
          <div class="h-48 overflow-hidden relative bg-white p-4 flex items-center justify-center border-b border-[var(--color-border)]">
            <img src="${p.image}" alt="${esc(p.name)}" loading="lazy" class="w-full h-full object-contain" />
            <span class="absolute top-3 left-3 bg-[var(--color-primary)] text-white text-[11px] font-bold px-2.5 py-1 rounded-full">${esc(p.badge)}</span>
          </div>
          <div class="p-5">
            <div class="text-xs font-bold text-[var(--color-primary)] mb-1">${esc(p.category)} · ${esc(p.format)}</div>
            <h3 class="text-lg font-bold mb-2">${esc(p.name)}</h3>
            <p class="text-sm text-[var(--color-muted)] leading-relaxed">${esc(p.summary)}</p>
          </div>
        </div>
        <div class="px-5 pb-5 flex gap-2">
          <a href="/${p.slug}" class="flex-1 text-center border border-[var(--color-border)] text-sm font-semibold py-2 rounded-lg hover:bg-stone-50">Read Review</a>
          <a href="${esc(p.url)}" rel="nofollow sponsored" target="_blank" class="flex-1 text-center btn-primary text-sm font-semibold py-2 rounded-lg">Official Site →</a>
        </div>
      </article>`).join('')}
    </div>
  </section>
  ${guidesSection}`;

fs.writeFileSync(path.join(outDir, 'index.html'), layout(`${THEME.siteName} — Off-Grid, Gardening & Woodworking Reviews (2026)`, THEME.tagline, '/', homeHtml));

for (const p of PRODUCTS) {
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3);
  const schema = `<script type="application/ld+json">${JSON.stringify([
    { '@context': 'https://schema.org', '@type': 'Product', name: p.name, category: p.category, image: p.image, description: p.summary },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${THEME.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: p.category, item: `${THEME.siteUrl}/#catalog` },
      { '@type': 'ListItem', position: 3, name: p.name, item: `${THEME.siteUrl}/${p.slug}` }
    ]},
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: `What is ${p.name} designed for?`, acceptedAnswer: { '@type': 'Answer', text: p.summary } },
      { '@type': 'Question', name: `Is ${p.name} a physical item or digital download?`, acceptedAnswer: { '@type': 'Answer', text: `Format listed: ${p.format}. Always confirm current edition, shipping, or digital access terms directly on the official vendor website.` } },
      { '@type': 'Question', name: `Where can I check current pricing and refund policy for ${p.name}?`, acceptedAnswer: { '@type': 'Answer', text: `Pricing, bundle bonuses, and return guarantees can change over time. Always verify the latest terms directly on the official publisher page linked on this review.` } }
    ]}
  ])}</script>`;

  const detailHtml = `
    <nav class="text-xs text-[var(--color-muted)] mb-4"><a href="/" class="hover:text-[var(--color-primary)]">Home</a> › <span>${esc(p.category)}</span> › <strong>${esc(p.name)}</strong></nav>
    <article class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto shadow-sm">
      <div class="grid md:grid-cols-2 gap-8 items-center mb-8">
        <div class="bg-white border border-[var(--color-border)] rounded-xl p-6 flex items-center justify-center h-64">
          <img src="${p.image}" alt="${esc(p.name)}" class="max-h-56 object-contain" />
        </div>
        <div>
          <span class="inline-block bg-[var(--color-highlight)] text-[var(--color-primary)] text-xs font-bold px-3 py-1 rounded-full mb-3">${esc(p.category)} · ${esc(p.format)}</span>
          <h1 class="text-3xl font-extrabold mb-3">${esc(p.name)} Review (2026)</h1>
          <p class="text-sm text-[var(--color-muted)] mb-5 leading-relaxed">${esc(p.summary)}</p>
          <a href="${esc(p.url)}" rel="nofollow sponsored" target="_blank" class="inline-block btn-primary font-bold px-6 py-3 rounded-lg">Visit Official Publisher Page →</a>
          <p class="text-[11px] text-stone-400 mt-2">Affiliate link: we may earn a commission at no extra cost to you.</p>
        </div>
      </div>

      <section class="mb-8">
        <h2 class="text-xl font-bold mb-3">Key Overview Highlights</h2>
        <ul class="list-disc pl-5 space-y-2 text-sm text-stone-700">
          ${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
        </ul>
      </section>

      <section class="mb-8 bg-stone-50 border border-[var(--color-border)] rounded-xl p-5">
        <h2 class="text-lg font-bold mb-2">Practical Buyer &amp; Safety Checklist</h2>
        <p class="text-sm text-stone-600 leading-relaxed">Before purchasing any DIY blueprint, off-grid guide, or physical preparedness kit, confirm the format (printed vs. digital), required tools or materials, local municipal rules, and official refund policy directly on the vendor page. This review is informational only.</p>
      </section>

      <section class="mb-8">
        <h2 class="text-xl font-bold mb-3">Frequently Asked Questions</h2>
        <div class="space-y-3 text-sm">
          <details class="border border-[var(--color-border)] rounded-lg p-4" open>
            <summary class="font-bold cursor-pointer">What is ${esc(p.name)} designed for?</summary>
            <p class="mt-2 text-stone-600">${esc(p.summary)}</p>
          </details>
          <details class="border border-[var(--color-border)] rounded-lg p-4">
            <summary class="font-bold cursor-pointer">Is it physical or digital?</summary>
            <p class="mt-2 text-stone-600">Format: ${esc(p.format)}. Always verify current delivery options and edition details on the official website linked above.</p>
          </details>
          <details class="border border-[var(--color-border)] rounded-lg p-4">
            <summary class="font-bold cursor-pointer">Where can I verify current pricing and guarantee terms?</summary>
            <p class="mt-2 text-stone-600">Prices, shipping fees, and return windows are controlled by the official vendor. Check the official checkout page directly before ordering.</p>
          </details>
        </div>
      </section>

      ${related.length ? `
      <section class="pt-6 border-t border-[var(--color-border)]">
        <h2 class="text-lg font-bold mb-4">More Guides in ${esc(p.category)}</h2>
        <div class="grid sm:grid-cols-3 gap-4">
          ${related.map((r) => `
          <a href="/${r.slug}" class="border border-[var(--color-border)] rounded-xl p-4 hover:border-[var(--color-primary)] transition">
            <div class="text-xs font-bold text-[var(--color-primary)] mb-1">${esc(r.badge)}</div>
            <div class="font-bold text-sm mb-1">${esc(r.name)}</div>
            <div class="text-xs text-stone-500">Read review →</div>
          </a>`).join('')}
        </div>
      </section>` : ''}
    </article>`;

  fs.writeFileSync(path.join(outDir, `${p.slug}.html`), layout(`${p.name} Review (2026) — Overview & Official Info | ${THEME.siteName}`, p.summary, `/${p.slug}.html`, detailHtml, schema));
}

for (const a of extraArticles) {
  fs.writeFileSync(path.join(outDir, `${a.slug}.html`), layout(`${a.title} | ${THEME.siteName}`, a.description, `/${a.slug}.html`, `
    <nav class="text-xs text-[var(--color-muted)] mb-4"><a href="/" class="hover:text-[var(--color-primary)]">Home</a> › <a href="/#guides" class="hover:text-[var(--color-primary)]">DIY Guides</a> › <strong>${esc(a.title)}</strong></nav>
    <article class="bg-white border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto shadow-sm">
      <h1 class="text-3xl font-extrabold mb-3">${esc(a.title)}</h1>
      <p class="text-xs text-stone-400 mb-6">Published ${esc(a.publishedAt)} · Editorial DIY Guide</p>
      <div class="space-y-4 text-stone-700 leading-relaxed">${a.html}</div>
      <div class="mt-8 pt-6 border-t border-[var(--color-border)]">
        <a href="/#catalog" class="inline-block btn-primary font-bold px-5 py-2.5 rounded-lg text-sm">Browse All ${PRODUCTS.length} Homestead &amp; DIY Reviews →</a>
      </div>
    </article>`));
}

fs.writeFileSync(path.join(outDir, 'disclosure.html'), layout(`Affiliate Disclosure | ${THEME.siteName}`, 'Affiliate transparency disclosure', '/disclosure.html', `<section class="bg-white border rounded-2xl p-8 max-w-3xl mx-auto space-y-3"><h1 class="text-2xl font-bold">Affiliate Disclosure</h1><p class="text-stone-600 text-sm leading-relaxed">${esc(THEME.siteName)} participates in affiliate marketing programs (including Digistore24). When you click a link to an official publisher or vendor page and complete a purchase, we may earn a commission at no additional cost to you. We never invent prices, discounts, or unverified claims.</p></section>`));
fs.writeFileSync(path.join(outDir, 'privacy.html'), layout(`Privacy Policy | ${THEME.siteName}`, 'Privacy Policy', '/privacy.html', `<section class="bg-white border rounded-2xl p-8 max-w-3xl mx-auto"><h1 class="text-2xl font-bold mb-4">Privacy Policy</h1><p class="text-stone-600 text-sm">We respect visitor privacy and use standard analytics (Google Analytics 4) to understand site traffic. External vendor websites operate under their own privacy policies.</p></section>`));
fs.writeFileSync(path.join(outDir, 'terms.html'), layout(`Terms of Use | ${THEME.siteName}`, 'Terms of Use', '/terms.html', `<section class="bg-white border rounded-2xl p-8 max-w-3xl mx-auto"><h1 class="text-2xl font-bold mb-4">Terms of Use</h1><p class="text-stone-600 text-sm">All content on this site is for informational and educational purposes only. Always follow proper workshop safety practices, local regulations, and official manufacturer or publisher instructions.</p></section>`));

const urls = ['/', ...PRODUCTS.map((p) => `/${p.slug}`), ...extraArticles.map((a) => `/${a.slug}`), '/disclosure', '/privacy', '/terms'];
fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${THEME.siteUrl}${u}</loc><lastmod>${UPDATED_AT}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${THEME.siteUrl}/sitemap.xml\n`);
fs.writeFileSync(path.join(outDir, `${THEME.indexNowKey}.txt`), `${THEME.indexNowKey}\n`);
fs.writeFileSync(path.join(outDir, 'ads.txt'), `google.com, ${THEME.adsenseId.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(path.join(outDir, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(THEME.siteName)}</title><link>${THEME.siteUrl}/</link><description>${esc(THEME.tagline)}</description><language>en-us</language>${extraArticles.slice(0, 10).map((a) => `<item><title>${esc(a.title)}</title><link>${THEME.siteUrl}/${esc(a.slug)}</link><description>${esc(a.description)}</description></item>`).join('')}</channel></rss>\n`);
console.log(`Homestead DIY Guide generated successfully (${urls.length} URLs)!`);
