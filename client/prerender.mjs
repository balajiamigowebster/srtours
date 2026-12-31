import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');
const pagesDir = path.join(__dirname, 'public', 'data', 'pages');
const blogsFile = path.join(__dirname, 'public', 'data', 'blogs.json');
const SITE_URL = 'https://srtours.net';

const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const blogs = fs.existsSync(blogsFile) ? JSON.parse(fs.readFileSync(blogsFile, 'utf8')) : [];

const localBusinessLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': ['TravelAgency', 'AutoRental'],
  name: 'SR Tours and Travels',
  url: SITE_URL,
  image: `${SITE_URL}/images/hero.jpg`,
  logo: `${SITE_URL}/images/logo.jpeg`,
  priceRange: '₹1200 - ₹13750',
  telephone: ['+91-9884300373', '+91-9884050506'],
  email: 'srtravelsrajesh@gmail.com',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 1389, Mylai Balaji Nagar, 3rd Block, 1st Main Road, Madipakkam, Pallikaranai',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    postalCode: '600100',
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 12.9500, longitude: 80.2050 },
  serviceArea: {
    '@type': 'GeoCircle',
    geoMidpoint: { '@type': 'GeoCoordinates', latitude: 12.9500, longitude: 80.2050 },
    geoRadius: '10000',
  },
  areaServed: [
    'Chennai', 'Madipakkam', 'Pallikaranai', 'Keelkattalai', 'Kovilambakkam',
    'Velachery', 'Medavakkam', 'Perumbakkam', 'Sholinganallur', 'Thoraipakkam',
    'Guindy', 'Adambakkam', 'Nanganallur', 'Alandur', 'Pallavaram',
    'Chrompet', 'Chitlapakkam', 'Selaiyur', 'Tambaram', 'Irumbuliyur', 'Adyar',
  ],
});

const faqLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do I book car rental in Chennai with SR Tours & Travels?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Call or WhatsApp +91 9884300373 / 9884050506 or book online at https://srtours.net/contact for 24/7 doorstep AC cab, Innova Crysta, and Tempo Traveller pickup across Chennai.',
      },
    },
    {
      '@type': 'Question',
      name: 'What Chennai tour packages and Rameswaram tour packages do you offer?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'SR Tours & Travels offers 1-day Chennai sightseeing, 2 & 3 day Rameswaram–Madurai–Thiruchendur temple tour packages, daily Tirupati darshan, Mahabalipuram, Pondicherry, Ooty, Kodaikanal, and Munnar packages.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which Chennai areas do you serve for cab and van rentals?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'From our office in Mylai Balaji Nagar, Pallikaranai & Madipakkam, we provide 24/7 pickups in Madipakkam, Pallikaranai, Medavakkam, Chrompet, Tambaram, Pallavaram, Nanganallur, Perungalathur, Vandalur, Velachery, OMR, and Chennai Airport.',
      },
    },
  ],
});

function renderHtml({ slug, title, description, keywords, tags, ogImage, isBlog, jsonLd, bodyHtml }) {
  const canonical = slug === 'home' ? `${SITE_URL}/` : `${SITE_URL}/${slug}`;
  const extraLd = slug === 'home' || slug === 'car-rental-in-chennai' || slug === 'chennai-tour-packages' || slug === 'rameswaram-tour-packages'
    ? [`<script type="application/ld+json">${faqLd}</script>`]
    : [];
  const ldScripts = [
    `<script type="application/ld+json">${localBusinessLd}</script>`,
    ...extraLd,
    ...(jsonLd || []).map((j) => `<script type="application/ld+json">${j}</script>`),
  ].join('\n    ');

  const metaKeywords = keywords || 'car rental in chennai, chennai tour packages, Rameswaram tour packages, travels in chennai, travels in madipakkam, travels in pallikaranai, tempo traveller chennai, SR Tours and Travels';
  const tagMetas = Array.isArray(tags)
    ? tags.map((t) => `<meta property="article:tag" content="${esc(t)}" />`)
    : [];

  const seoHead = [
    `<meta name="keywords" content="${esc(metaKeywords)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<meta name="geo.region" content="IN-TN" />`,
    `<meta name="geo.placename" content="Chennai" />`,
    `<meta name="geo.position" content="12.9500;80.2050" />`,
    `<meta name="ICBM" content="12.9500, 80.2050" />`,
    `<link rel="alternate" hreflang="en-IN" href="${esc(canonical)}" />`,
    `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:site_name" content="SR Tours and Travels" />`,
    `<meta property="og:type" content="${isBlog ? 'article' : 'website'}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    `<meta property="og:image" content="${esc(ogImage)}" />`,
    `<meta property="og:image:alt" content="${esc(title)}" />`,
    ...tagMetas,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${esc(ogImage)}" />`,
    ldScripts,
  ].join('\n    ');

  let out = template
    .replace(/<title>.*?<\/title>/s, `<title>${esc(title)}</title>`)
    .replace(
      /<meta name="description"[^>]*>/i,
      `<meta name="description" content="${esc(description)}" />`
    )
    .replace('</head>', `    ${seoHead}\n  </head>`);

  if (bodyHtml) {
    out = out.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
  }
  return out;
}

const files = fs.readdirSync(pagesDir).filter((f) => f.endsWith('.json'));
let count = 0;

for (const file of files) {
  const pg = JSON.parse(fs.readFileSync(path.join(pagesDir, file), 'utf8'));
  const slug = pg.slug || file.replace(/\.json$/, '');
  const isBlog = pg.type === 'blog';

  let title = pg.title || 'SR Tours and Travels - Chennai Tour Packages & Car Rentals';
  let description =
    pg.description ||
    'SR Tours and Travels - temple tours, leisure tours, and 24/7 cab, van & tempo traveller rentals in Chennai.';
  let ogImage = pg.image ? `${SITE_URL}${pg.image}` : `${SITE_URL}/images/hero.jpg`;
  let bodyHtml = '';

  if (slug === 'home') {
    title = 'SR Tours and Travels - Car Rental in Chennai, Chennai Tour Packages & Rameswaram Tour Packages';
    description =
      'Book affordable car rental in Chennai, customized Chennai tour packages, and Rameswaram tour packages with SR Tours & Travels. 24/7 AC cabs, Innova Crysta, tempo travellers & airport transfers. Call +91 9884300373.';
    const blogLinks = blogs.map((b) => `<a href="/${esc(b.slug)}">${esc(b.title)}</a>`).join(' | ');
    bodyHtml = `<main><h1>SR Tours and Travels – Car Rental in Chennai, Chennai Tour Packages &amp; Rameswaram Tour Packages</h1><p>${esc(description)}</p><nav>${blogLinks}</nav></main>`;
  } else if (slug === 'tariff') {
    title = 'Car Rental in Chennai Tariff – AC Cab, Innova & Tempo Traveller Rates | SR Tours';
    description =
      'Transparent car rental in Chennai tariff from SR Tours & Travels. Check hourly, local & outstation rates for Swift Dzire, Etios, Innova Crysta, Hycross, Fortuner, Tempo Traveller & Mini Bus.';
    bodyHtml = `<main><h1>Car Rental in Chennai – Tariff &amp; Rates</h1><p>${esc(description)}</p></main>`;
  } else if (slug === 'vehicle') {
    title = 'Car Rental in Chennai Fleet – Sedans, SUVs, Innova & Tempo Travellers | SR Tours';
    description =
      'Explore our AC car rental in Chennai fleet: Swift Dzire, Toyota Etios, Innova Crysta, Hycross, Tempo Travellers & Mini Buses for local, airport & outstation travel.';
    bodyHtml = `<main><h1>Car Rental in Chennai – Our Fleet</h1><p>${esc(description)}</p></main>`;
  } else if (slug === 'packages') {
    title = 'Chennai Tour Packages & Rameswaram Tour Packages | SR Tours and Travels';
    description =
      'Book customized Chennai tour packages, Rameswaram tour packages, Tirupati darshan, Mahabalipuram, Ooty & Kodaikanal tours in AC vehicles with SR Tours & Travels.';
    bodyHtml = `<main><h1>Chennai Tour Packages &amp; Rameswaram Tour Packages</h1><p>${esc(description)}</p></main>`;
  } else if (slug === 'south-india-temple-tour') {
    title = 'Rameswaram Tour Packages & South India Temple Tour from Chennai | SR Tours';
    description =
      'Book 2-day & 3-day Rameswaram tour packages and South India temple tours from Chennai covering Ramanathaswamy Temple, Madurai, Thiruchendur & Kanyakumari.';
    bodyHtml = `<main><h1>Rameswaram Tour Packages &amp; South India Temple Tour</h1><p>${esc(description)}</p></main>`;
  } else if (slug === 'blogs') {
    title = 'Area-Wise Travels in Chennai & Tour Blogs - SR Tours and Travels';
    description =
      'Explore SR Tours and Travels area-wise cab, van, and tour rental guides across Chennai including Madipakkam, Pallikaranai, Medavakkam, Chrompet, Tambaram, Pallavaram, Nanganallur, Perungalathur, and Vandalur.';
    const links = blogs
      .map((b) => `<li><a href="/${esc(b.slug)}">${esc(b.title)}</a> - ${esc(b.description || b.excerpt)}</li>`)
      .join('');
    bodyHtml = `<main><h1>Travels in Chennai – Area-Wise Guides &amp; Blogs</h1><ul>${links}</ul></main>`;
  } else if (slug === 'tourdaily-destinations') {
    title = 'Destinations Gallery - SR Tours and Travels Chennai';
    description =
      'Explore South India temple tours, Ooty, Kodaikanal, Munnar, Yercaud, Mahabalipuram, and Pondicherry destination photos by SR Tours and Travels Chennai.';
    bodyHtml = `<main><h1>Destinations Gallery - SR Tours and Travels</h1><p>${esc(description)}</p></main>`;
  } else if (isBlog) {
    // Full SEO content + tags + internal links directly in HTML for Googlebot
    const tagsHtml = Array.isArray(pg.tags) && pg.tags.length
      ? `<p>Tags: ${pg.tags.map((t) => `<span>${esc(t)}</span>`).join(', ')}</p>`
      : '';
    const relHtml = Array.isArray(pg.related) && pg.related.length
      ? `<nav aria-label="Related Travel Guides">${pg.related.slice(0, 12).map((r) => `<a href="/${esc(r.slug)}">${esc(r.title)}</a>`).join(' | ')}</nav>`
      : '';
    bodyHtml = `<article><h1>${esc(title)}</h1>${pg.html || ''}${tagsHtml}${relHtml}</article>`;
  } else {
    const cleanTitle = title.replace(/\s*[-|–]\s*srtoursandtravels$/i, '').trim();
    title = `${cleanTitle} - SR Tours and Travels Chennai`;
    bodyHtml = `<main><h1>${esc(cleanTitle)}</h1><p>${esc(description)}</p></main>`;
  }

  const html = renderHtml({
    slug,
    title,
    description,
    keywords: pg.keywords || (Array.isArray(pg.tags) ? pg.tags.join(', ') : ''),
    tags: pg.tags || [],
    ogImage,
    isBlog,
    jsonLd: pg.jsonLd || [],
    bodyHtml,
  });

  if (slug === 'home') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html);
  } else {
    const outDir = path.join(distDir, slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html);
  }
  count++;
}

console.log(`Pre-rendered SEO HTML for ${count} routes into client/dist/`);
