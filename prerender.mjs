import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, 'dist');
const PUBLIC_DIR = path.resolve(__dirname, 'public');
const SERVER_ENTRY = path.resolve(DIST_DIR, 'server', 'entry-server.js');

export const sitemapEntries = [
  { loc: 'https://perfectpartyeventsae.com/', lastmod: '2026-09-27' },
  { loc: 'https://perfectpartyeventsae.com/about-us/', lastmod: '2026-09-27' },
  { loc: 'https://perfectpartyeventsae.com/services/', lastmod: '2026-08-22' },
  { loc: 'https://perfectpartyeventsae.com/corporate-events/', lastmod: '2026-09-27' },
  { loc: 'https://perfectpartyeventsae.com/services/exhibition-stand-design-abu-dhabi/', lastmod: '2026-09-27' },
  { loc: 'https://perfectpartyeventsae.com/services/corporate-gala-events-abu-dhabi/', lastmod: '2026-09-27' },
  { loc: 'https://perfectpartyeventsae.com/services/product-launch-events-abu-dhabi/', lastmod: '2026-09-27' },
  { loc: 'https://perfectpartyeventsae.com/services/corporate-conference-organizer-abu-dhabi/', lastmod: '2026-09-27' },
  { loc: 'https://perfectpartyeventsae.com/services/brand-activation-agency-abu-dhabi/', lastmod: '2026-09-27' },
  { loc: 'https://perfectpartyeventsae.com/services/theme-decoration-private-events-abu-dhabi/', lastmod: '2026-09-27' },
  { loc: 'https://perfectpartyeventsae.com/gallery/', lastmod: '2026-08-22' },
  { loc: 'https://perfectpartyeventsae.com/rentals/', lastmod: '2026-09-27' },
  { loc: 'https://perfectpartyeventsae.com/contact-us/', lastmod: '2026-09-27' },
  { loc: 'https://perfectpartyeventsae.com/event-management-company/', lastmod: '2026-09-27' },
  { loc: 'https://perfectpartyeventsae.com/event-organizers/', lastmod: '2026-09-27' },
  { loc: 'https://perfectpartyeventsae.com/how-to-design-the-best-creative-event-concept/', lastmod: '2026-08-22' },
  { loc: 'https://perfectpartyeventsae.com/the-complete-corporate-event-planning-checklist-for-the-uae-2026/', lastmod: '2026-08-22' },
  { loc: 'https://perfectpartyeventsae.com/how-to-choose-the-right-event-management-companies/', lastmod: '2026-08-22' },
  { loc: 'https://perfectpartyeventsae.com/blog/', lastmod: '2026-11-08' },
  { loc: 'https://perfectpartyeventsae.com/blog/exhibition-stand-design-companies-dubai/', lastmod: '2026-09-27' },
  { loc: 'https://perfectpartyeventsae.com/blog/corporate-event-food-station-packages/', lastmod: '2026-10-03' },
  { loc: 'https://perfectpartyeventsae.com/blog/outdoor-event-rentals-abu-dhabi-open-air-venues/', lastmod: '2026-10-04' },
  { loc: 'https://perfectpartyeventsae.com/blog/luxury-event-av-lighting-packages-polished-launches/', lastmod: '2026-11-08' },
  { loc: 'https://perfectpartyeventsae.com/blog/luxury-event-timeline-templates-abu-dhabi/', lastmod: '2026-11-08' },
  { loc: 'https://perfectpartyeventsae.com/blog/uae-national-day-event-planning-abu-dhabi-dubai/', lastmod: '2026-11-08' },
  { loc: 'https://perfectpartyeventsae.com/blog/luxury-wedding-planning-abu-dhabi/', lastmod: '2026-11-30' }
];

// Routes to pre-render (25 canonical sitemap routes + 2 legal utility pages)
const routes = [
  ...sitemapEntries.map(e => new URL(e.loc).pathname),
  '/privacy-policy/',
  '/terms-conditions/'
];

const skipClientBuild = process.argv.includes('--skip-client-build');

function generateSitemapXml() {
  const urlsXml = sitemapEntries
    .map(entry => {
      return `  <url>\n    <loc>${entry.loc}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;
}

async function syncSitemapFiles() {
  console.log('Generating and synchronizing sitemap.xml...');
  const xmlContent = generateSitemapXml();

  // Write to public/sitemap.xml (source)
  const publicSitemapPath = path.join(PUBLIC_DIR, 'sitemap.xml');
  await fs.writeFile(publicSitemapPath, xmlContent, 'utf-8');
  console.log(`Synchronized sitemap to ${publicSitemapPath}`);

  // Write to dist/sitemap.xml (build output)
  const distSitemapPath = path.join(DIST_DIR, 'sitemap.xml');
  await fs.writeFile(distSitemapPath, xmlContent, 'utf-8');
  console.log(`Synchronized sitemap to ${distSitemapPath}`);
}

async function prerender() {
  if (!skipClientBuild) {
    console.log('Building Vite client bundle...');
    execSync('npx vite build', { stdio: 'inherit' });
  }

  console.log('Building Vite server (SSR) bundle...');
  execSync('npx vite build --ssr src/entry-server.jsx --outDir dist/server', {
    env: { ...process.env, VITE_SSR_BUILD: 'true' },
    stdio: 'inherit'
  });

  console.log('Loading SSR bundle...');
  const { render } = await import(`file://${SERVER_ENTRY}`);
  
  let rawTemplate = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf-8');
  // Strip any pre-existing SSR head tags and body content to obtain clean template shell
  const template = rawTemplate
    .replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta\s+name=["']description["'][\s\S]*?>/gi, '')
    .replace(/<link\s+rel=["']canonical["'][\s\S]*?>/gi, '')
    .replace(/<div\s+id="?root"?\s*>[\s\S]*<\/div>\s*<\/body>/i, '<div id="root"></div></body>');

  for (const route of routes) {
    console.log(`Prerendering route (SSR): ${route}`);
    
    const helmetContext = {};
    const { html } = render(route, helmetContext);
    const { helmet } = helmetContext;

    // Collect head tags from helmet if available
    let headTags = '';
    if (helmet) {
      if (helmet.title) headTags += helmet.title.toString() + '\n';
      if (helmet.meta) headTags += helmet.meta.toString() + '\n';
      if (helmet.link) headTags += helmet.link.toString() + '\n';
      if (helmet.script) headTags += helmet.script.toString() + '\n';
    }

    let renderedHtml = html;
    
    // In React 19 SSR, document metadata (<title>, <meta>, <link>) is often rendered into body/root HTML.
    // Move metadata elements into <head> for ALL routes so SEO tags are in the initial server-rendered HTML <head>.
    const extracted = [];
    const titleMatch = renderedHtml.match(/<title[^>]*>[\s\S]*?<\/title>/i);
    if (titleMatch) {
      extracted.push(titleMatch[0]);
      renderedHtml = renderedHtml.replace(titleMatch[0], '');
    }
    const metaMatches = renderedHtml.match(/<meta[^>]*>/gi) || [];
    for (const m of metaMatches) {
      extracted.push(m);
      renderedHtml = renderedHtml.replace(m, '');
    }
    const canonicalMatch = renderedHtml.match(/<link[^>]*rel=["']canonical["'][^>]*>/i);
    if (canonicalMatch) {
      extracted.push(canonicalMatch[0]);
      renderedHtml = renderedHtml.replace(canonicalMatch[0], '');
    }

    if (extracted.length > 0) {
      headTags = extracted.join('\n') + '\n' + headTags;
    }

    // Canonical verification: ensure route has matching canonical URL
    const canonicalCheck = headTags.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i);
    if (canonicalCheck) {
      const canonicalHref = canonicalCheck[1];
      const expectedHref = `https://perfectpartyeventsae.com${route}`;
      if (canonicalHref !== expectedHref) {
        console.warn(`[CANONICAL CHECK WARNING] Route ${route} has canonical ${canonicalHref}, expected ${expectedHref}`);
      } else {
        console.log(`[CANONICAL VERIFIED] Route ${route} -> ${canonicalHref}`);
      }
    } else {
      console.warn(`[CANONICAL MISSING] Route ${route} has no canonical tag in headTags!`);
    }

    // Insert head tags before </head> and body HTML inside <div id="root"></div>
    let pageHtml = template;
    if (/<!-- SEO Meta Tags.*-->/i.test(template)) {
      pageHtml = template.replace(/<!-- SEO Meta Tags.*-->/i, headTags);
    } else {
      pageHtml = template.replace('</head>', `${headTags}\n</head>`);
    }
    pageHtml = pageHtml.replace(/<div\s+id="?root"?\s*><\/div>/i, `<div id="root">${renderedHtml}</div>`);

    // Determine target output file path
    let filePath = path.join(DIST_DIR, route);
    if (route === '/') {
      filePath = path.join(DIST_DIR, 'index.html');
    } else {
      if (!filePath.endsWith('.html')) {
        await fs.mkdir(filePath, { recursive: true });
        filePath = path.join(filePath, 'index.html');
      }
    }

    await fs.writeFile(filePath, pageHtml, 'utf-8');
    console.log(`Saved pre-rendered HTML to ${filePath}`);
  }

  // Clean up the server bundle so we don't deploy unnecessary server scripts to Vercel static hosting
  console.log('Cleaning up server directory...');
  await fs.rm(path.join(DIST_DIR, 'server'), { recursive: true, force: true });
  
  // Synchronize sitemap.xml in public/ and dist/
  await syncSitemapFiles();

  console.log('Prerendering and sitemap generation completed successfully.');
}

prerender().catch(err => {
  console.error('Prerendering failed:', err);
  process.exit(1);
});
