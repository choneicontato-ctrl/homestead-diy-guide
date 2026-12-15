import fs from 'fs';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.log('GEMINI_API_KEY not set; skipping article generation.');
  process.exit(0);
}

const file = 'articles.json';
const articles = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
const topics = [
  'Backyard Homesteading for Beginners: Planning Your First Quarter-Acre or Patio Garden',
  'Medicinal Herb Gardening Basics: Sunlight, Soil Drainage, and Seed Starting Tips',
  'Off-Grid Water Preparedness: Comparing Storage, Filtration, and DIY Collection Concepts',
  'Essential Hand Tools Every Beginner Woodworker Should Own First',
  'How to Read Woodworking Blueprints and Cut Lists Without Wasting Lumber',
  'Small-Space Urban Food Production: Raised Beds, Containers, and Vertical Gardens',
  'Home Power Outage Readiness: Practical Backup Planning for Families',
  'Printed Survival Manuals vs Digital PDFs: Building an Offline Reference Library',
  'Composting and Soil Health Fundamentals for Self-Sufficient Backyard Gardens',
  'Seasonal Homestead Maintenance Checklist: Spring Planting Through Winter Prep',
  'DIY Shed and Workbench Planning: Space, Lighting, and Basic Safety Rules',
  'How to Organize Emergency Water, Pantry Staples, and Seed Reserves at Home'
];

const SUBTOPICS = [
  'Raised Garden Beds, Soil Mixes, and Seasonal Crop Rotation',
  'Rainwater Harvesting Barrels, Filtration, and Safe Non-Potable Use',
  'Home Medicinal Herb Drying, Storage Jars, and Seed Saving Basics',
  'Beginner Garage Woodworking Setup: Joinery, Clamps, and Dust Safety',
  'DIY Shed Framing, Foundation Blocks, and Lumber Selection Basics',
  '72-Hour Family Power & Water Emergency Kit Organization',
  'Aquaponics and Small Backyard Composting Systems Without Odors',
  'Cold-Frame Gardening and Frost Protection for Extended Harvests',
  'Offline Preparedness Libraries, Field Guides, and Radio Basics',
  'Tool Maintenance, Rust Prevention, and Blade Sharpening at Home'
];

const ANGLES = [
  'Step-by-Step Beginner Planning Guide',
  'Common Rookie Mistakes to Avoid',
  'Space & Budget Trade-Offs Explained',
  'Essential Safety & Local Code Checklist',
  'Seasonal Maintenance Routine'
];

const matrixTopics = SUBTOPICS.flatMap((sub) => ANGLES.map((ang) => `${sub}: ${ang}`));
const scheduledTopic = [...topics, ...matrixTopics].find((t) => !articles.some((a) => a.topic === t));
const isEvergreenMode = !scheduledTopic;
const recentTitles = articles.map((a) => a.title).filter(Boolean).slice(0, 40);
const nextTopic = scheduledTopic || `Evergreen US Homesteading & DIY Buyer Guide (${new Date().toISOString().split('T')[0]})`;

const prompt = isEvergreenMode
  ? `Choose 1 fresh, specific, non-duplicate educational US English topic (550-700 words) about backyard homesteading, raised-bed food gardening, rainwater storage, woodworking blueprints, off-grid preparedness, or home self-reliance.
Avoid overlapping these recent titles:
${recentTitles.map((t, i) => `${i + 1}. ${t}`).join('\n')}
Rules:
- Informational only; NO invented prices, NO fake discounts, NO unverified medical claims, NO exaggerated promises.
- Include practical checklists, safety reminders, and realistic expectations for US homeowners and beginners.
- Return ONLY valid JSON with keys: "title", "slug", "description", "html" (using only <h2>, <p>, <ul>, <li> tags).`
  : `Write a neutral, practical educational DIY & homesteading buyer guide in US English (550-700 words) on: "${nextTopic}".
Rules:
- Informational only; NO invented prices, NO fake discounts, NO unverified medical claims, NO exaggerated promises.
- Include practical checklists, safety reminders, and realistic expectations for US homeowners and beginners.
- Return ONLY valid JSON with keys: "title", "slug", "description", "html" (using only <h2>, <p>, <ul>, <li> tags).`;

const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);

async function fetchGeminiWithRetry(url, options, maxRetries = 4) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Gemini API attempt ${attempt + 1}/${maxRetries + 1}...`);
      const res = await fetch(url, options);
      if (res.ok) return res;

      const errorBody = await res.text();
      if (!RETRYABLE_STATUSES.has(res.status)) {
        console.error(`Gemini API non-retryable error (${res.status}):`, errorBody);
        process.exit(0);
      }
      console.error(`Gemini API transient error (${res.status}) on attempt ${attempt + 1}/${maxRetries + 1}:`, errorBody);
    } catch (err) {
      console.error(`Gemini API network/fetch error on attempt ${attempt + 1}/${maxRetries + 1}:`, err?.message || err);
    }

    if (attempt < maxRetries) {
      const delayMs = 5000 * (2 ** attempt);
      console.log(`Waiting ${delayMs / 1000}s before retry ${attempt + 2}/${maxRetries + 1}...`);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  console.error(`Gemini API failed after ${maxRetries + 1} attempts. Exiting gracefully without breaking deploy.`);
  process.exit(0);
}

const res = await fetchGeminiWithRetry(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' }
    })
  }
);

const raw = (await res.json())?.candidates?.[0]?.content?.parts?.[0]?.text;
if (!raw) {
  console.error('Empty Gemini response text.');
  process.exit(0);
}

const parsed = JSON.parse(raw);
const slug = String(parsed.slug || nextTopic).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!articles.some((a) => a.slug === slug)) {
  articles.unshift({
    topic: nextTopic,
    slug,
    title: parsed.title || nextTopic,
    description: parsed.description || nextTopic,
    html: parsed.html || '',
    publishedAt: new Date().toISOString().split('T')[0]
  });
  fs.writeFileSync(file, JSON.stringify(articles, null, 2));
  console.log('Generated new cloud article:', slug);
}
