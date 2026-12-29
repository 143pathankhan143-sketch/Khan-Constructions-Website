import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const html = readFileSync('index.html', 'utf8');
const canonical =
  'https://143pathankhan143-sketch.github.io/Khan-Constructions-Website/';

function getJsonLd(): {
  '@graph': Array<Record<string, unknown>>;
} {
  const match = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  expect(match).not.toBeNull();
  return JSON.parse(match?.[1] ?? '{}') as ReturnType<typeof getJsonLd>;
}

describe('production metadata and crawl guidance', () => {
  it('uses the real GitHub Pages canonical and social URLs without local or invented hosts', () => {
    expect(html).toContain(`rel="canonical"`);
    expect(html).toContain(`href="${canonical}"`);
    expect(html).toContain(`property="og:url"`);
    expect(html).toContain(`content="${canonical}"`);
    expect(html).toContain('https://143pathankhan143-sketch.github.io/Khan-Constructions-Website/assets/portfolio/completed-apartment-building.jpg');
    expect(html).not.toMatch(/localhost|127\.0\.0\.1/i);
    expect(html).not.toMatch(/https?:\/\/(?!143pathankhan143-sketch\.github\.io|schema\.org)/);
  });

  it('emits valid GeneralContractor JSON-LD with only confirmed public repair offers', () => {
    const data = getJsonLd();
    const business = data['@graph'].find((entry) => entry['@type'] === 'GeneralContractor');
    expect(business).toBeDefined();
    expect(business?.telephone).toBe('+919730785397');
    expect(business?.address).toMatchObject({
      addressLocality: 'Latur',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    });

    const catalog = business?.hasOfferCatalog as {
      itemListElement: Array<{ itemOffered: { name: string } }>;
    };
    const names = catalog.itemListElement.map((entry) => entry.itemOffered.name);
    expect(names).toHaveLength(37);
    expect(new Set(names).size).toBe(names.length);
    expect(names).toContain('Complete Building Repair & Structural Rehabilitation');
    expect(names).toContain('RCC Frame Repair');
    expect(names).toContain('Complete Turnkey Renovation');
    expect(names).not.toContain('Column Strengthening');
    expect(names).not.toContain('Structural Retrofitting');
    expect(names).not.toContain('Electrical Repair Coordination');
    expect(names).not.toContain('Plumbing Repair Coordination');
  });

  it('keeps sitemap and repository robots guidance scoped to the project path', () => {
    const sitemap = readFileSync('public/sitemap.xml', 'utf8');
    const robots = readFileSync('public/robots.txt', 'utf8');
    expect(sitemap).toContain(`<loc>${canonical}</loc>`);
    expect(robots).toContain('Allow: /Khan-Constructions-Website/');
    expect(robots).toContain(`Sitemap: ${canonical}sitemap.xml`);
    expect(robots).toContain('does not replace the github.io host-level robots.txt');
  });
});
