import fs from 'fs';
import path from 'path';

const outDir = path.resolve('dist');
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

// ============================================================
// THEME & PORTAL CONFIG (Master Portal Template v2 — Variant A: Wirecutter Matrix)
// ============================================================
const THEME = {
  siteName: 'Homestead DIY Guide',
  siteUrl: 'https://homestead-diy-guide.pages.dev',
  tagline: 'Independent Off-Grid Living, Backyard Gardening, Woodworking & Preparedness Reviews (US)',
  layoutVariant: 'wirecutter',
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
    badge: 'Best Printed Water Guide',
    format: 'Printed Book · Off-Grid Water',
    deliveryType: 'physical',
    bestFor: 'Homesteaders & preppers wanting an offline printed drought water guide',
    notFor: 'Readers looking strictly for instant PDF-only downloads without shipping',
    pros: ['Physical printed manual accessible without power or internet', 'Focused on practical household drought and off-grid water resilience', 'Direct official checkout with publisher support'],
    cons: ['Requires physical shipping time compared to instant digital guides', 'DIY water collection output depends on local climate and setup'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_1598075/image/product/QDX17G0N.png',
    summary: 'Printed handbook presenting a DIY off-grid water-generation approach designed for homesteaders, preppers, and households planning for drought resilience.',
    highlights: ['Physical printed book format for offline reference', 'Tailored to homesteading, green energy, and drought preparedness', 'Verify current shipping options and guarantee terms on the official page'],
    url: 'https://uswaterrevolution.com/#aff=EduardoRodrigues'
  },
  {
    slug: 'medicinal-garden-kit-review',
    name: 'Medicinal Garden Kit',
    category: 'Backyard Gardening & Herbs',
    badge: 'Best Physical Seed Kit',
    format: 'Seed Kit · Backyard Herbs',
    deliveryType: 'physical',
    bestFor: 'Home gardeners who want physical herb seeds shipped ready to plant',
    notFor: 'Buyers who only want a digital reading guide without physical planting',
    pros: ['Physical deliverable seed kit for hands-on backyard growing', 'Accessible for beginner and intermediate home gardeners', 'Includes curated traditional herb varieties in one package'],
    cons: ['Requires soil, sunlight, and seasonal watering patience', 'Check local growing zone suitability on the official page'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_982786/image/product/XMOVSTQF.png',
    summary: 'Physical deliverable seed kit focused on growing traditional medicinal plants at home for backyard gardening and household self-reliance.',
    highlights: ['Physical seed kit delivered directly to your door', 'Built for beginner and intermediate backyard gardeners', 'Check seed varieties and planting instructions on the official site'],
    url: 'https://medicinalseedkit.com/kit/#aff=EduardoRodrigues'
  },
  {
    slug: 'the-self-sufficient-backyard-review',
    name: 'The Self-Sufficient Backyard',
    category: 'Backyard Gardening & Herbs',
    badge: 'Best Overall Homestead Book',
    format: 'Printed Book · Homesteading',
    deliveryType: 'physical',
    bestFor: 'Suburban and rural homeowners building a broad quarter-acre homestead plan',
    notFor: 'Readers seeking a single-topic woodworking or electronics manual',
    pros: ['Broad coverage of food production, off-grid projects, and DIY builds', 'Printed edition built for long-term workshop and home shelf use', 'Well-suited for suburban yards as well as rural properties'],
    cons: ['Broad scope means individual topics are less specialized than dedicated niche books', 'Requires shipping time for the printed copy'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_972962/image/product/CB0AV3HH.png',
    summary: 'Printed homesteading book covering small-space food production, off-grid projects, backyard gardening, DIY builds, and everyday self-sufficiency.',
    highlights: ['Covers practical small-property and suburban homestead projects', 'Printed edition ideal for keeping in a workshop or home library', 'Review table of contents and delivery details on the official site'],
    url: 'https://independentbackyard.com/my-book/#aff=EduardoRodrigues'
  },
  {
    slug: 'beginners-guide-to-woodworking-hand-tools-review',
    name: "The Beginner's Guide to Woodworking with Hand Tools",
    category: 'Woodworking & DIY Plans',
    badge: 'Best Small-Space Woodworking',
    format: 'Digital Ebook · Woodworking',
    deliveryType: 'digital',
    bestFor: 'Apartment and small-garage beginners building furniture with hand tools',
    notFor: 'Experienced woodworkers looking for heavy table-saw shop blueprints',
    pros: ['Apartment-friendly approach with low noise and minimal fine dust', 'Avoids expensive power-tool startup costs', 'Instant digital access right after checkout'],
    cons: ['Hand-tool builds take more manual effort than power-tool workflows', 'Digital-only format requires a phone, tablet, or printer'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_4776295/image/product/L3TC3BCJ.png',
    summary: 'Apartment-friendly digital woodworking guide built around hand tools, helping beginners build practical furniture projects without a full workshop or heavy power tools.',
    highlights: ['Designed for small spaces, garages, and apartments', 'Focuses on essential hand tools rather than costly machinery', 'Instant digital access via the official publisher page'],
    url: 'http://www.betterdailyguide.site/ds24/the-beginners-guide-to-woodworking#aff=EduardoRodrigues'
  },
  {
    slug: 'teds-woodworking-plans-review',
    name: 'TedsWoodworking DIY Plans',
    category: 'Woodworking & DIY Plans',
    badge: 'Best Project Blueprint Library',
    format: 'Digital Download · Blueprints',
    deliveryType: 'digital',
    bestFor: 'DIY builders and hobbyists wanting a wide catalog of downloadable plans',
    notFor: 'Beginners wanting a single short hand-tool starter course',
    pros: ['Downloadable project blueprints covering indoor and outdoor builds', 'Instant digital library accessible across devices', 'Useful reference for sheds, furniture, and weekend workshop builds'],
    cons: ['Large catalog requires filtering to pick the right beginner project', 'Check exact tool and lumber requirements before cutting'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_5942011/image/product/LI15XEMK.png',
    summary: 'Digital woodworking plans package created for DIY builders, hobbyists, and craft enthusiasts looking for step-by-step project blueprints.',
    highlights: ['Downloadable woodworking blueprints and project diagrams', 'Suitable for home workshops, sheds, and outdoor DIY builds', 'Confirm included plan list and access terms on the official page'],
    url: 'https://feelbetter-today.com/teds-diy-plan/#aff=EduardoRodrigues'
  },
  {
    slug: 'the-5-minute-garden-review',
    name: 'The 5-Minute Garden',
    category: 'Backyard Gardening & Herbs',
    badge: 'Best Compact Space Garden',
    format: 'Digital Ebook · Urban Gardening',
    deliveryType: 'digital',
    bestFor: 'Busy families and urban beginners growing food in compact spaces',
    notFor: 'Large-acreage farmers looking for commercial crop manuals',
    pros: ['Focused on low daily upkeep for busy schedules', 'Adaptable to balconies, patios, and small backyards', 'Instant digital download with zero shipping wait'],
    cons: ['Does not include physical seeds or containers', 'Harvest volume scales with available container space and sunlight'],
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
    deliveryType: 'physical',
    bestFor: 'Homeowners seeking a physical emergency property-readiness deliverable',
    notFor: 'Readers looking for a gardening or general homesteading book',
    pros: ['Physical preparedness deliverable shipped directly from vendor', 'Focused specifically on home emergency contingency planning', 'Direct manufacturer order page and support'],
    cons: ['Requires physical shipping and storage space', 'Confirm exact kit inventory and local laws before ordering'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_4214548/image/product/UT366CTB.png',
    summary: 'Physical emergency preparedness deliverable kit designed for homeowners focused on property readiness and emergency contingency planning.',
    highlights: ['Physical kit shipped directly from the official vendor', 'Focused on practical emergency and home preparedness', 'Inspect full kit contents and shipping policy on the official website'],
    url: 'https://www.antilooter-kit.com/main#aff=EduardoRodrigues'
  },
  {
    slug: 'davids-shield-emp-preparedness-review',
    name: "David's Shield Preparedness Book",
    category: 'Home Preparedness & Survival',
    badge: 'Best Grid-Outage Manual',
    format: 'Printed Book · Grid Readiness',
    deliveryType: 'physical',
    bestFor: 'Preparedness planners focused on EMP and extended grid-outage readiness',
    notFor: 'Readers looking for everyday backyard gardening or woodworking plans',
    pros: ['Hard-copy printed format usable during power outages', 'Targeted toward protecting essential household electronics and routines', 'Offline emergency reference shelf addition'],
    cons: ['Niche focus on grid-collapse scenarios rather than general homesteading', 'Requires shipping time for physical book delivery'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_1597879/image/product/3I4SOCGG.png',
    summary: 'Hard-copy survival and grid-collapse readiness handbook centered on EMP preparedness and protecting essential household electronics.',
    highlights: ['Printed manual readable without power or internet access', 'Focused on power-grid disruption and EMP preparedness basics', 'Review chapter overview and return policy on the official site'],
    url: 'https://thedavidsshield.com/d/daff/#aff=EduardoRodrigues'
  },
  {
    slug: 'easy-diy-power-plan-review',
    name: 'Easy DIY Power Plan',
    category: 'Off-Grid Water & Power',
    badge: 'Best DIY Backup Power Guide',
    format: 'Digital Ebook · DIY Power',
    deliveryType: 'digital',
    bestFor: 'DIY-minded homeowners exploring off-grid backup energy concepts',
    notFor: 'Buyers who prefer plug-and-play commercial battery stations with zero assembly',
    pros: ['Instant digital access to DIY backup power concepts', 'Tailored for workshop, solar, and preparedness audiences', 'No waiting for physical shipping'],
    cons: ['Requires sourcing separate hardware components and safe electrical handling', 'Always verify local electrical safety codes before building'],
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
    deliveryType: 'physical',
    bestFor: 'Preppers wanting a printed DIY atmospheric water-converter manual',
    notFor: 'Users wanting a ready-made commercial filtration appliance out of the box',
    pros: ['Printed book format ready for offline emergency reference', 'Step-by-step DIY concept tailored to off-grid water resilience', 'Direct official vendor checkout'],
    cons: ['Requires separate materials to assemble any DIY build', 'Performance varies significantly with ambient humidity'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_982345/image/product/XDV2K95Z.png',
    summary: 'Printed off-grid water guide presenting a DIY atmospheric water-converter concept for emergency preparedness and self-reliant households.',
    highlights: ['Physical book tailored to emergency water resilience', 'Geared toward preppers and off-grid homesteaders', 'Check official vendor page for materials overview and guarantee'],
    url: 'https://getwaterfreedomsystem.com/index-auto-vturb-cinematic-pbs-lead-2.html#aff=EduardoRodrigues'
  },
  {
    slug: 'aqua-tower-diy-water-guide-review',
    name: 'Aqua Tower DIY Water Guide',
    category: 'Off-Grid Water & Power',
    badge: 'Best Digital Water Guide',
    format: 'Digital Download · Off-Grid Water',
    deliveryType: 'digital',
    bestFor: 'Homeowners wanting instant digital access to DIY water collection concepts',
    notFor: 'Buyers who specifically want a physical printed hardcover mailed to them',
    pros: ['Instant digital download for immediate DIY planning', 'Focused on drought preparedness and household water backup', 'Zero shipping fees or transit delays'],
    cons: ['Digital-only format unless printed at home', 'Requires sourcing materials separately based on your setup'],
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
    deliveryType: 'physical',
    bestFor: 'Gardeners wanting a 260-page physical reference on growing traditional herbs',
    notFor: 'Readers seeking medical treatment advice or instant digital-only eBooks',
    pros: ['Substantial 260-page physical gardening reference book', 'Covers backyard cultivation and traditional herbal preparations', 'Great offline companion alongside a backyard seed kit'],
    cons: ['Does not include physical seeds', 'Informational reference only — not a substitute for clinical medical care'],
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
    deliveryType: 'digital',
    bestFor: 'Households exploring compact micro-farming for steady food backup',
    notFor: 'Traditional row-crop gardeners looking for printed botanical books',
    pros: ['Tailored for compact footprints and small-space food backup', 'Instant digital access immediately after order', 'Useful for emergency food-resilience planning'],
    cons: ['Requires separate growing supplies and consistent upkeep', 'Digital format only'],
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
    deliveryType: 'hybrid',
    bestFor: 'Beginners wanting both a physical reference book and digital access',
    notFor: 'Readers looking strictly for woodworking plans or seed kits',
    pros: ['Combines physical book durability with digital convenience', 'Covers foundational self-reliance and homesteading skills', 'Practical all-in-one preparedness starter manual'],
    cons: ['General overview rather than deep specialization in one craft', 'Verify current bundle terms on the official website'],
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
    deliveryType: 'physical',
    bestFor: 'Readers interested in historical frontier self-reliance and food preservation',
    notFor: 'Modern solar/electronics DIYers looking for electrical schematics',
    pros: ['Printed offline manual for emergency reference shelves', 'Covers traditional frontier skills and low-tech preservation concepts', 'Complements modern preparedness plans well'],
    cons: ['Historical/low-tech focus rather than modern off-grid electronics', 'Requires physical delivery time'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_980730/image/product/YGJF2J6J.png',
    summary: 'Printed frontier self-reliance and preparedness handbook covering historical survival skills, food preservation concepts, and household readiness.',
    highlights: ['Inspired by traditional frontier self-reliance practices', 'Printed offline format for emergency reference shelves', 'Check current edition and refund terms on the official page'],
    url: 'https://www.lostfrontierhandbook.net/vsl/index_ds24.php#aff=EduardoRodrigues'
  }
];

const COMPARISONS = [
  ['josephs-well-water-guide-review', 'water-freedom-system-review'],
  ['josephs-well-water-guide-review', 'aqua-tower-diy-water-guide-review'],
  ['easy-diy-power-plan-review', 'davids-shield-emp-preparedness-review'],
  ['medicinal-garden-kit-review', 'backyard-healing-herbs-book-review'],
  ['the-self-sufficient-backyard-review', 'the-5-minute-garden-review'],
  ['the-5-minute-garden-review', 'pocket-farm-food-system-review'],
  ['beginners-guide-to-woodworking-hand-tools-review', 'teds-woodworking-plans-review'],
  ['homesteaders-handbook-review', 'lost-frontier-handbook-review']
].map(([slugA, slugB]) => {
  const a = PRODUCTS.find((p) => p.slug === slugA);
  const b = PRODUCTS.find((p) => p.slug === slugB);
  const shortA = slugA.replace(/-review$/, '');
  const shortB = slugB.replace(/-review$/, '');
  return { slug: `compare-${shortA}-vs-${shortB}`, a, b };
}).filter((c) => c.a && c.b);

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

const layout = (title, desc, canonical, bodyHtml, extraSchema = '', stickyBar = '') => `<!DOCTYPE html>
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
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="shortcut icon" href="/favicon.svg">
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
  <script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
</head>
<body class="antialiased ${stickyBar ? 'pb-20 md:pb-0' : ''}">
  <div id="ux-read-bar" aria-hidden="true"></div>
  <header class="sticky top-0 z-50 bg-[var(--color-surface)] border-b border-[var(--color-border)] shadow-sm">
    <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
      <a href="/" class="font-extrabold text-xl tracking-tight text-[var(--color-primary)]">🌲 ${esc(THEME.siteName)}</a>
      <div class="hidden md:flex flex-1 max-w-md relative">
        <input id="searchBox" type="search" placeholder="Search DIY plans, homestead books, off-grid guides..." class="w-full pl-4 pr-4 py-2 text-sm border border-[var(--color-border)] rounded-full bg-[var(--color-background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
      </div>
      <nav class="flex items-center gap-4 text-xs font-semibold text-[var(--color-muted)]">
        <a href="/#top-picks" class="hover:text-[var(--color-primary)]">Top Picks</a>
        <a href="/#comparisons" class="hover:text-[var(--color-primary)]">Comparisons</a>
        <a href="/#finder" class="hover:text-[var(--color-primary)]">Finder</a>
        <a href="/#guides" class="hover:text-[var(--color-primary)]">Guides</a>
      </nav>
    </div>
    <div class="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div class="max-w-7xl mx-auto px-4 py-2 flex gap-2 overflow-x-auto text-xs font-semibold">
        ${CATEGORIES.map((c, i) => `<button onclick="filterCat('${esc(c).replace(/'/g, "\\'")}', this)" class="cat-pill ${i === 0 ? 'active' : ''} whitespace-nowrap px-3 py-1.5 rounded-full border border-[var(--color-border)]">${esc(c)}</button>`).join('')}
      </div>
    </div>
  </header>

  <main class="max-w-7xl mx-auto px-4 py-6">${bodyHtml}</main>
  ${stickyBar}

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
          <li><a href="/about">About</a></li><li><a href="/contact">Contact</a></li><li><a href="/privacy">Privacy Policy</a></li>
          <li><a href="/terms">Terms of Use</a></li>
          <li><a href="/rss.xml">RSS Feed</a></li>
        </ul>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-[var(--color-border)] text-center">© ${new Date().getFullYear()} ${esc(THEME.siteName)} · Independent Homestead &amp; DIY Portal · Updated ${UPDATED_AT}</div>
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

<style id="ux-perf-styles">
@view-transition{navigation:auto}
html{scroll-behavior:smooth}
#ux-read-bar{position:fixed;top:0;left:0;width:100%;height:3px;background:linear-gradient(90deg,#16a34a,#f59e0b);transform-origin:0 50%;transform:scaleX(0);will-change:transform;z-index:9999;pointer-events:none}
.btn,.cta-btn,a.btn{transition:transform .18s cubic-bezier(0.165,0.84,0.44,1),opacity .18s cubic-bezier(0.165,0.84,0.44,1)}
.btn:active,.cta-btn:active{transform:scale(0.98) !important}
#ux-top-btn{position:fixed;right:16px;bottom:74px;width:40px;height:40px;border-radius:999px;border:2px solid #fff;background:#0f172a;color:#fff;font-size:1.05rem;font-weight:800;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.22);opacity:0;transform:translateY(10px);pointer-events:none;z-index:990;transition:transform .2s cubic-bezier(0.165,0.84,0.44,1),opacity .2s cubic-bezier(0.165,0.84,0.44,1)}
#ux-top-btn.is-visible{opacity:1;transform:translateY(0);pointer-events:auto}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.01ms !important;transition-duration:.01ms !important}}
</style>
<button type="button" id="ux-top-btn" aria-label="Back to top" title="Back to top" onclick="window.scrollTo({top:0,behavior:'smooth'})">&uarr;</button>
<script>
(function(){
  var rb=document.getElementById('ux-read-bar'),tb=document.getElementById('ux-top-btn'),tk=false;
  function onScroll(){
    var sy=window.scrollY||window.pageYOffset||0;
    var mx=Math.max(1,(document.documentElement.scrollHeight||1)-window.innerHeight);
    if(rb) rb.style.transform='scaleX('+Math.min(1,Math.max(0,sy/mx)).toFixed(4)+')';
    if(tb){if(sy>460)tb.classList.add('is-visible');else tb.classList.remove('is-visible');}
    tk=false;
  }
  window.addEventListener('scroll',function(){if(!tk){tk=true;window.requestAnimationFrame(onScroll);}},{passive:true});
  var pf={};
  function pre(a){
    if(!a||!a.href||a.origin!==window.location.origin||a.pathname===window.location.pathname||pf[a.href])return;
    pf[a.href]=1;var l=document.createElement('link');l.rel='prefetch';l.href=a.href;document.head.appendChild(l);
  }
  document.addEventListener('pointerenter',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href^="/"]'):null;if(a)pre(a);},true);
  document.addEventListener('touchstart',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href^="/"]'):null;if(a)pre(a);},{passive:true});
})();
</script>
</body>
</html>`;

const TOP_PICKS = PRODUCTS.slice(0, 6);

const finderScript = `<script>
  const FINDER_DATA = ${JSON.stringify(PRODUCTS.map((p) => ({
    slug: p.slug, name: p.name, category: p.category, badge: p.badge, format: p.format, deliveryType: p.deliveryType, bestFor: p.bestFor, url: p.url
  })))};
  function runFinder() {
    const goal = document.getElementById('fGoal')?.value || 'All';
    const fmt = document.getElementById('fFormat')?.value || 'all';
    let matches = FINDER_DATA.filter(p => (goal === 'All' || p.category === goal) && (fmt === 'all' || p.deliveryType === fmt || (fmt === 'physical' && p.deliveryType === 'hybrid') || (fmt === 'digital' && p.deliveryType === 'hybrid')));
    if (!matches.length) matches = FINDER_DATA.filter(p => goal === 'All' || p.category === goal);
    const out = document.getElementById('finderResults');
    if (!out) return;
    out.innerHTML = matches.slice(0, 3).map(p => '<div class="bg-white border border-[var(--color-border)] rounded-xl p-4 flex flex-col justify-between"><div><span class="text-[11px] font-bold uppercase text-[var(--color-primary)]">' + p.badge + '</span><h3 class="font-bold text-sm mt-1">' + p.name + '</h3><p class="text-xs text-stone-600 mt-1">' + p.bestFor + '</p></div><div class="mt-3 flex gap-2"><a href="/' + p.slug + '" class="flex-1 text-center text-xs font-semibold border border-[var(--color-border)] py-1.5 rounded-lg hover:bg-stone-50">Review</a><a href="' + p.url + '" rel="nofollow sponsored" target="_blank" class="flex-1 text-center text-xs font-semibold btn-primary py-1.5 rounded-lg">Official Site →</a></div></div>').join('');
  }
  document.addEventListener('DOMContentLoaded', runFinder);
</script>`;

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

// VARIANT A: Wirecutter Split Hero + Above-the-Fold Quick Comparison Matrix
const homeHtml = `
  <section class="grid lg:grid-cols-12 gap-6 mb-10 items-stretch">
    <div class="lg:col-span-7 bg-stone-900 text-white rounded-2xl p-7 sm:p-9 flex flex-col justify-between shadow-md">
      <div>
        <span class="inline-block bg-[var(--color-primary)] text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-4">2026 Independent Buyer Matrix · Verified Official Sources</span>
        <h1 class="text-3xl sm:text-4xl font-extrabold leading-tight mb-3">Best Off-Grid, Gardening &amp; DIY Guides Compared (${new Date().getFullYear()})</h1>
        <p class="text-sm sm:text-base text-stone-300 leading-relaxed mb-6">Side-by-side overviews of ${PRODUCTS.length} homesteading books, backyard seed kits, woodworking blueprints, and preparedness manuals — with honest trade-offs and direct publisher links.</p>
      </div>
      <div class="flex flex-wrap gap-3">
        <a href="#top-picks" class="btn-primary text-sm font-bold px-5 py-2.5 rounded-lg">Jump to Comparison Table ↓</a>
        <a href="#finder" class="bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-5 py-2.5 rounded-lg">Use 3-Click Guide Finder</a>
      </div>
    </div>
    <div class="lg:col-span-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
      <div class="text-xs font-extrabold uppercase tracking-wider text-[var(--color-primary)] mb-3">Editor's Quick Picks by Use Case</div>
      <div class="space-y-3">
        ${PRODUCTS.slice(0, 3).map((p) => `
        <div class="flex items-center gap-3 p-2.5 rounded-xl border border-[var(--color-border)] hover:border-[var(--color-primary)] transition">
          <img src="${p.image}" alt="${esc(p.name)}" class="w-14 h-14 object-contain bg-white rounded-lg p-1 border border-[var(--color-border)] shrink-0" />
          <div class="min-w-0 flex-1">
            <div class="text-[11px] font-bold text-[var(--color-accent)]">${esc(p.badge)}</div>
            <a href="/${p.slug}" class="font-bold text-sm block truncate hover:text-[var(--color-primary)]">${esc(p.name)}</a>
            <div class="text-[11px] text-[var(--color-muted)] truncate">${esc(p.format)}</div>
          </div>
          <a href="${esc(p.url)}" rel="nofollow sponsored" target="_blank" class="btn-primary text-xs font-bold px-3 py-1.5 rounded-lg shrink-0">Official →</a>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section id="top-picks" class="mb-10 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-sm overflow-hidden">
    <div class="p-5 border-b border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="text-xl font-extrabold">Quick Comparison Table — Top Picks (${new Date().getFullYear()})</h2>
        <p class="text-xs text-[var(--color-muted)]">Verified attributes only (no invented ratings or prices). Always check current pricing on the official vendor page.</p>
      </div>
      <span class="text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-highlight)] px-3 py-1 rounded-full">Updated ${UPDATED_AT}</span>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left text-sm">
        <thead class="bg-stone-50 text-xs uppercase text-[var(--color-muted)] border-b border-[var(--color-border)]">
          <tr>
            <th class="py-3 px-4">Guide / Kit</th>
            <th class="py-3 px-4">Decision Badge</th>
            <th class="py-3 px-4">Format</th>
            <th class="py-3 px-4">Best For</th>
            <th class="py-3 px-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[var(--color-border)]">
          ${TOP_PICKS.map((p) => `
          <tr class="hover:bg-stone-50/70">
            <td class="py-3 px-4 font-bold">
              <a href="/${p.slug}" class="flex items-center gap-3 hover:text-[var(--color-primary)]">
                <img src="${p.image}" alt="${esc(p.name)}" loading="lazy" class="w-10 h-10 object-contain rounded border border-[var(--color-border)] bg-white p-1 shrink-0" />
                <span>${esc(p.name)}</span>
              </a>
            </td>
            <td class="py-3 px-4"><span class="inline-block bg-[var(--color-highlight)] text-[var(--color-primary)] text-xs font-bold px-2.5 py-1 rounded-full">${esc(p.badge)}</span></td>
            <td class="py-3 px-4 text-xs text-[var(--color-muted)]">${esc(p.format)}</td>
            <td class="py-3 px-4 text-xs text-stone-700 max-w-xs">${esc(p.bestFor)}</td>
            <td class="py-3 px-4 text-right whitespace-nowrap">
              <a href="/${p.slug}" class="text-xs font-semibold text-[var(--color-primary)] hover:underline mr-3">Review</a>
              <a href="${esc(p.url)}" rel="nofollow sponsored" target="_blank" class="btn-primary text-xs font-bold px-3 py-1.5 rounded-lg inline-block">Official Site →</a>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </section>

  <section id="finder" class="mb-10 bg-[var(--color-highlight)] border border-emerald-200 rounded-2xl p-6">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
      <div>
        <h2 class="text-lg font-extrabold text-[var(--color-primary-dark)]">Interactive Homestead &amp; DIY Guide Finder</h2>
        <p class="text-xs text-stone-600">Select your main focus and preferred format to match the right verified resources from our catalog.</p>
      </div>
      <div class="flex flex-wrap gap-3">
        <select id="fGoal" onchange="runFinder()" class="text-xs font-semibold bg-white border border-[var(--color-border)] rounded-lg px-3 py-2">
          <option value="All">Any Goal / Category</option>
          ${CATEGORIES.slice(1).map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
        </select>
        <select id="fFormat" onchange="runFinder()" class="text-xs font-semibold bg-white border border-[var(--color-border)] rounded-lg px-3 py-2">
          <option value="all">Any Format (Physical or Digital)</option>
          <option value="physical">Printed Book / Physical Kit</option>
          <option value="digital">Instant Digital Download / Ebook</option>
        </select>
      </div>
    </div>
    <div id="finderResults" class="grid sm:grid-cols-3 gap-4"></div>
  </section>

  <section id="comparisons" class="mb-10">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-extrabold border-l-4 border-[var(--color-accent)] pl-3">Head-to-Head Comparisons (${COMPARISONS.length} Side-by-Side Matchups)</h2>
    </div>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      ${COMPARISONS.map((c) => `
      <a href="/${c.slug}" class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-4 shadow-sm hover:border-[var(--color-primary)] transition flex flex-col justify-between">
        <div>
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-[var(--color-accent)]">Head-to-Head · ${esc(c.a.category)}</span>
          <h3 class="text-sm font-bold mt-1 text-[var(--color-text)]">${esc(c.a.name)} <span class="text-[var(--color-primary)]">vs</span> ${esc(c.b.name)}</h3>
        </div>
        <span class="mt-3 text-xs font-bold text-[var(--color-primary)]">Compare side by side →</span>
      </a>`).join('')}
    </div>
  </section>

  <section id="catalog" class="mb-10">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-extrabold border-l-4 border-[var(--color-primary)] pl-3">All Homestead &amp; DIY Reviews (${PRODUCTS.length} Verified Guides &amp; Kits)</h2>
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
  ${guidesSection}
  ${finderScript}`;

fs.writeFileSync(path.join(outDir, 'index.html'), layout(`${THEME.siteName} — Off-Grid, Gardening & Woodworking Reviews (${new Date().getFullYear()})`, THEME.tagline, '/', homeHtml));

// INDIVIDUAL PRODUCT REVIEW PAGES (with Quick Verdict, Pros & Cons, Spec Table, Comparisons, Sticky Mobile CTA)
for (const p of PRODUCTS) {
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3);
  const prodComparisons = COMPARISONS.filter((c) => c.a.slug === p.slug || c.b.slug === p.slug);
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

  const stickyBar = `<div class="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-[var(--color-border)] px-4 py-3 shadow-lg flex items-center justify-between gap-3">
    <div class="min-w-0">
      <div class="text-[10px] font-bold uppercase text-[var(--color-primary)]">${esc(p.badge)}</div>
      <div class="text-xs font-extrabold truncate">${esc(p.name)}</div>
    </div>
    <a href="${esc(p.url)}" rel="nofollow sponsored" target="_blank" class="btn-primary text-xs font-bold px-4 py-2.5 rounded-lg shrink-0">Official Site →</a>
  </div>`;

  const detailHtml = `
    <nav class="text-xs text-[var(--color-muted)] mb-4"><a href="/" class="hover:text-[var(--color-primary)]">Home</a> › <span>${esc(p.category)}</span> › <strong>${esc(p.name)}</strong></nav>
    <article class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto shadow-sm">
      <div class="grid md:grid-cols-2 gap-8 items-center mb-8">
        <div class="bg-white border border-[var(--color-border)] rounded-xl p-6 flex items-center justify-center h-64">
          <img src="${p.image}" alt="${esc(p.name)}" class="max-h-56 object-contain" />
        </div>
        <div>
          <span class="inline-block bg-[var(--color-highlight)] text-[var(--color-primary)] text-xs font-bold px-3 py-1 rounded-full mb-3">${esc(p.badge)} · ${esc(p.format)}</span>
          <h1 class="text-3xl font-extrabold mb-3">${esc(p.name)} Review (${new Date().getFullYear()})</h1>
          <p class="text-sm text-[var(--color-muted)] mb-5 leading-relaxed">${esc(p.summary)}</p>
          <a href="${esc(p.url)}" rel="nofollow sponsored" target="_blank" class="inline-block btn-primary font-bold px-6 py-3 rounded-lg">Visit Official Publisher Page →</a>
          <p class="text-[11px] text-stone-400 mt-2">Affiliate link: we may earn a commission at no extra cost to you.</p>
        </div>
      </div>

      <section class="mb-8 bg-[var(--color-highlight)] border border-emerald-200 rounded-xl p-5">
        <h2 class="text-base font-extrabold text-[var(--color-primary-dark)] mb-2">Quick Editorial Verdict</h2>
        <div class="grid sm:grid-cols-3 gap-4 text-xs text-stone-700">
          <div><strong class="block text-stone-900 mb-1">Best For</strong>${esc(p.bestFor)}</div>
          <div><strong class="block text-stone-900 mb-1">Not Ideal For</strong>${esc(p.notFor)}</div>
          <div><strong class="block text-stone-900 mb-1">Verified Format</strong>${esc(p.format)}</div>
        </div>
      </section>

      <section class="mb-8 grid sm:grid-cols-2 gap-5">
        <div class="border border-emerald-200 bg-emerald-50/40 rounded-xl p-5">
          <h2 class="text-base font-bold text-emerald-900 mb-3">Key Strengths (Pros)</h2>
          <ul class="space-y-2 text-sm text-stone-700">${p.pros.map((x) => `<li class="flex gap-2"><span class="text-emerald-700 font-bold">✓</span><span>${esc(x)}</span></li>`).join('')}</ul>
        </div>
        <div class="border border-amber-200 bg-amber-50/40 rounded-xl p-5">
          <h2 class="text-base font-bold text-amber-900 mb-3">Considerations (Trade-Offs)</h2>
          <ul class="space-y-2 text-sm text-stone-700">${p.cons.map((x) => `<li class="flex gap-2"><span class="text-amber-700 font-bold">•</span><span>${esc(x)}</span></li>`).join('')}</ul>
        </div>
      </section>

      <section class="mb-8">
        <h2 class="text-xl font-bold mb-3">Verified Product Specifications</h2>
        <div class="overflow-hidden border border-[var(--color-border)] rounded-xl">
          <table class="w-full text-sm">
            <tbody class="divide-y divide-[var(--color-border)]">
              <tr><th class="bg-stone-50 text-left py-2.5 px-4 w-44 text-xs uppercase text-[var(--color-muted)]">Product Name</th><td class="py-2.5 px-4 font-semibold">${esc(p.name)}</td></tr>
              <tr><th class="bg-stone-50 text-left py-2.5 px-4 text-xs uppercase text-[var(--color-muted)]">Category</th><td class="py-2.5 px-4">${esc(p.category)}</td></tr>
              <tr><th class="bg-stone-50 text-left py-2.5 px-4 text-xs uppercase text-[var(--color-muted)]">Format</th><td class="py-2.5 px-4">${esc(p.format)}</td></tr>
              <tr><th class="bg-stone-50 text-left py-2.5 px-4 text-xs uppercase text-[var(--color-muted)]">Editorial Tag</th><td class="py-2.5 px-4">${esc(p.badge)}</td></tr>
              <tr><th class="bg-stone-50 text-left py-2.5 px-4 text-xs uppercase text-[var(--color-muted)]">Official Order Page</th><td class="py-2.5 px-4"><a href="${esc(p.url)}" rel="nofollow sponsored" target="_blank" class="text-[var(--color-primary)] font-semibold hover:underline">Verify latest pricing &amp; guarantee on official site →</a></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      ${prodComparisons.length ? `
      <section class="mb-8 bg-stone-50 border border-[var(--color-border)] rounded-xl p-5">
        <h2 class="text-base font-bold mb-3">Compare ${esc(p.name)} Side by Side</h2>
        <div class="flex flex-wrap gap-2">
          ${prodComparisons.map((c) => `<a href="/${c.slug}" class="text-xs font-bold bg-white border border-[var(--color-border)] px-3 py-2 rounded-lg hover:border-[var(--color-primary)] text-[var(--color-primary)]">${esc(c.a.name)} vs ${esc(c.b.name)} →</a>`).join('')}
        </div>
      </section>` : ''}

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

  fs.writeFileSync(path.join(outDir, `${p.slug}.html`), layout(`${p.name} Review (${new Date().getFullYear()}) — Overview & Official Info | ${THEME.siteName}`, p.summary, `/${p.slug}.html`, detailHtml, schema, stickyBar));
}

// AUTOMATIC HEAD-TO-HEAD "A vs B" COMPARISON PAGES
for (const c of COMPARISONS) {
  const { a, b } = c;
  const title = `${a.name} vs ${b.name} (${new Date().getFullYear()}) — Side-by-Side Comparison`;
  const desc = `Compare ${a.name} (${a.format}) vs ${b.name} (${b.format}): key differences, format, pros, trade-offs, and who each option fits best.`;
  const schema = `<script type="application/ld+json">${JSON.stringify([
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${THEME.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Comparisons', item: `${THEME.siteUrl}/#comparisons` },
      { '@type': 'ListItem', position: 3, name: `${a.name} vs ${b.name}`, item: `${THEME.siteUrl}/${c.slug}` }
    ]},
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: `What is the main difference between ${a.name} and ${b.name}?`, acceptedAnswer: { '@type': 'Answer', text: `${a.name} (${a.format}) is best for ${a.bestFor.toLowerCase()}, while ${b.name} (${b.format}) is best for ${b.bestFor.toLowerCase()}.` } },
      { '@type': 'Question', name: `Where can I check current prices for both ${a.name} and ${b.name}?`, acceptedAnswer: { '@type': 'Answer', text: `Always check the official publisher websites linked in the comparison table for up-to-date pricing, shipping, and refund terms.` } }
    ]}
  ])}</script>`;

  const vsHtml = `
    <nav class="text-xs text-[var(--color-muted)] mb-4"><a href="/" class="hover:text-[var(--color-primary)]">Home</a> › <a href="/#comparisons" class="hover:text-[var(--color-primary)]">Comparisons</a> › <strong>${esc(a.name)} vs ${esc(b.name)}</strong></nav>
    <article class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto shadow-sm">
      <span class="inline-block bg-[var(--color-highlight)] text-[var(--color-primary)] text-xs font-bold px-3 py-1 rounded-full mb-3">Side-by-Side Comparison · ${esc(a.category)}</span>
      <h1 class="text-2xl sm:text-3xl font-extrabold mb-3">${esc(a.name)} vs ${esc(b.name)} (${new Date().getFullYear()})</h1>
      <p class="text-sm text-[var(--color-muted)] mb-6 leading-relaxed">Deciding between <strong>${esc(a.name)}</strong> and <strong>${esc(b.name)}</strong>? Below is a factual side-by-side breakdown of format, ideal use case, and verified highlights so you can pick the right fit.</p>

      <div class="overflow-x-auto border border-[var(--color-border)] rounded-xl mb-8">
        <table class="w-full text-sm text-left">
          <thead class="bg-stone-50 border-b border-[var(--color-border)]">
            <tr>
              <th class="py-3 px-4 text-xs uppercase text-[var(--color-muted)] w-36">Attribute</th>
              <th class="py-3 px-4 font-bold">${esc(a.name)}</th>
              <th class="py-3 px-4 font-bold">${esc(b.name)}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--color-border)]">
            <tr>
              <th class="py-3 px-4 bg-stone-50 text-xs uppercase text-[var(--color-muted)]">Preview</th>
              <td class="py-3 px-4"><img src="${a.image}" alt="${esc(a.name)}" class="h-24 object-contain" /></td>
              <td class="py-3 px-4"><img src="${b.image}" alt="${esc(b.name)}" class="h-24 object-contain" /></td>
            </tr>
            <tr><th class="py-3 px-4 bg-stone-50 text-xs uppercase text-[var(--color-muted)]">Badge</th><td class="py-3 px-4 font-semibold text-[var(--color-primary)]">${esc(a.badge)}</td><td class="py-3 px-4 font-semibold text-[var(--color-primary)]">${esc(b.badge)}</td></tr>
            <tr><th class="py-3 px-4 bg-stone-50 text-xs uppercase text-[var(--color-muted)]">Format</th><td class="py-3 px-4">${esc(a.format)}</td><td class="py-3 px-4">${esc(b.format)}</td></tr>
            <tr><th class="py-3 px-4 bg-stone-50 text-xs uppercase text-[var(--color-muted)]">Best For</th><td class="py-3 px-4">${esc(a.bestFor)}</td><td class="py-3 px-4">${esc(b.bestFor)}</td></tr>
            <tr><th class="py-3 px-4 bg-stone-50 text-xs uppercase text-[var(--color-muted)]">Trade-Off</th><td class="py-3 px-4 text-stone-600">${esc(a.cons[0])}</td><td class="py-3 px-4 text-stone-600">${esc(b.cons[0])}</td></tr>
            <tr>
              <th class="py-3 px-4 bg-stone-50 text-xs uppercase text-[var(--color-muted)]">Official Site</th>
              <td class="py-3 px-4"><a href="${esc(a.url)}" rel="nofollow sponsored" target="_blank" class="btn-primary text-xs font-bold px-4 py-2 rounded-lg inline-block">Visit ${esc(a.name)} →</a></td>
              <td class="py-3 px-4"><a href="${esc(b.url)}" rel="nofollow sponsored" target="_blank" class="btn-primary text-xs font-bold px-4 py-2 rounded-lg inline-block">Visit ${esc(b.name)} →</a></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="grid sm:grid-cols-2 gap-5 mb-6">
        <div class="border border-[var(--color-border)] rounded-xl p-5">
          <h2 class="text-base font-bold mb-2">Choose ${esc(a.name)} if...</h2>
          <ul class="list-disc pl-5 space-y-1.5 text-sm text-stone-700">${a.pros.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          <a href="/${a.slug}" class="inline-block mt-4 text-xs font-bold text-[var(--color-primary)] hover:underline">Read full ${esc(a.name)} review →</a>
        </div>
        <div class="border border-[var(--color-border)] rounded-xl p-5">
          <h2 class="text-base font-bold mb-2">Choose ${esc(b.name)} if...</h2>
          <ul class="list-disc pl-5 space-y-1.5 text-sm text-stone-700">${b.pros.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          <a href="/${b.slug}" class="inline-block mt-4 text-xs font-bold text-[var(--color-primary)] hover:underline">Read full ${esc(b.name)} review →</a>
        </div>
      </div>
    </article>`;

  fs.writeFileSync(path.join(outDir, `${c.slug}.html`), layout(`${title} | ${THEME.siteName}`, desc, `/${c.slug}.html`, vsHtml, schema));
}

for (const a of extraArticles) {
  fs.writeFileSync(path.join(outDir, `${a.slug}.html`), layout(`${a.title} | ${THEME.siteName}`, a.description, `/${a.slug}.html`, `
    <nav class="text-xs text-[var(--color-muted)] mb-4"><a href="/" class="hover:text-[var(--color-primary)]">Home</a> › <a href="/#guides" class="hover:text-[var(--color-primary)]">DIY Guides</a> › <strong>${esc(a.title)}</strong></nav>
    <article class="bg-white border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto shadow-sm">
      <h1 class="text-3xl font-extrabold mb-3">${esc(a.title)}</h1>
      <p class="text-xs text-stone-400 mb-6">Published ${esc(a.publishedAt)} · Editorial DIY Guide</p>
      <div class="space-y-4 text-stone-700 leading-relaxed">${a.html}</div>
      <div class="mt-8 pt-6 border-t border-[var(--color-border)] flex flex-wrap gap-3">
        <a href="/#top-picks" class="inline-block btn-primary font-bold px-5 py-2.5 rounded-lg text-sm">See 2026 Quick Comparison Table →</a>
        <a href="/#comparisons" class="inline-block border border-[var(--color-border)] font-bold px-5 py-2.5 rounded-lg text-sm hover:bg-stone-50">Browse Head-to-Head Matchups</a>
      </div>
    </article>`));
}

fs.writeFileSync(path.join(outDir, 'disclosure.html'), layout(`Affiliate Disclosure | ${THEME.siteName}`, 'Affiliate transparency disclosure', '/disclosure.html', `<section class="bg-white border rounded-2xl p-8 max-w-3xl mx-auto space-y-3"><h1 class="text-2xl font-bold">Affiliate Disclosure</h1><p class="text-stone-600 text-sm leading-relaxed">${esc(THEME.siteName)} participates in affiliate marketing programs (including Digistore24). When you click a link to an official publisher or vendor page and complete a purchase, we may earn a commission at no additional cost to you. We never invent prices, discounts, or unverified ratings.</p></section>`));
fs.writeFileSync(path.join(outDir, 'privacy.html'), layout(`Privacy Policy | ${THEME.siteName}`, 'Privacy Policy', '/privacy.html', `<section class="bg-white border rounded-2xl p-8 max-w-3xl mx-auto"><h1 class="text-2xl font-bold mb-4">Privacy Policy</h1><p class="text-stone-600 text-sm">We respect visitor privacy and use standard analytics (Google Analytics 4) to understand site traffic. External vendor websites operate under their own privacy policies.</p></section>`));
fs.writeFileSync(path.join(outDir, 'terms.html'), layout(`Terms of Use | ${THEME.siteName}`, 'Terms of Use', '/terms.html', `<section class="bg-white border rounded-2xl p-8 max-w-3xl mx-auto"><h1 class="text-2xl font-bold mb-4">Terms of Use</h1><p class="text-stone-600 text-sm">All content on this site is for informational and educational purposes only. Always follow proper workshop safety practices, local regulations, and official manufacturer or publisher instructions.</p></section>`));


for (const sp of [
  { s: 'about', t: 'About Us', b: '<h1>About Us</h1><p>Independent editorial comparison and consumer guide portal. We research official manufacturer and publisher documentation to help visitors compare options transparently without fabricated prices or ratings.</p>' },
  { s: 'contact', t: 'Contact', b: '<h1>Editorial Contact</h1><p>For editorial questions, corrections, or notices, contact us at: <strong>chonei.contato@gmail.com</strong>.</p>' },
]) {
  fs.writeFileSync(path.join(outDir, `${sp.s}.html`), layout(`${sp.t} | ${THEME.siteName}`, sp.t, `/${sp.s}.html`, `<article class="bg-white border rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto space-y-3">${sp.b}</article>`));
}

const urls = ['/', ...PRODUCTS.map((p) => `/${p.slug}`), ...COMPARISONS.map((c) => `/${c.slug}`), ...extraArticles.map((a) => `/${a.slug}`), '/disclosure', '/privacy', '/terms'];
fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${THEME.siteUrl}${u}</loc><lastmod>${UPDATED_AT}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${THEME.siteUrl}/sitemap.xml\n`);
fs.writeFileSync(path.join(outDir, 'favicon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#00FF9D"/><stop offset="100%" stop-color="#00F5FF"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="#09090B"/><rect x="3" y="3" width="58" height="58" rx="11" fill="none" stroke="url(#g)" stroke-width="4"/><text x="32" y="42" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="28" fill="url(#g)">HD</text></svg>\n');
fs.writeFileSync(path.join(outDir, `${THEME.indexNowKey}.txt`), `${THEME.indexNowKey}\n`);
fs.writeFileSync(path.join(outDir, 'ads.txt'), `google.com, ${THEME.adsenseId.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(path.join(outDir, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(THEME.siteName)}</title><link>${THEME.siteUrl}/</link><description>${esc(THEME.tagline)}</description><language>en-us</language>${extraArticles.slice(0, 10).map((a) => `<item><title>${esc(a.title)}</title><link>${THEME.siteUrl}/${esc(a.slug)}</link><description>${esc(a.description)}</description></item>`).join('')}</channel></rss>\n`);
console.log(`Homestead DIY Guide v2 (Wirecutter) generated successfully (${urls.length} URLs, ${COMPARISONS.length} A vs B pages)!`);
