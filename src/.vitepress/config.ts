import { defineConfig } from 'vitepress';
import { SITE_META } from '../data/site';

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_META.brandName,
  titleTemplate: ':title | 2027机场榜',
  description: SITE_META.description,
  cleanUrls: false,
  lastUpdated: true,
  ignoreDeadLinks: false,
  head: [
    ['meta', { name: 'theme-color', content: '#090909' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
    ['meta', { property: 'og:site_name', content: '2027机场榜' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'robots', content: 'index, follow, max-image-preview:large' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
  ],
  transformHead({ pageData, siteConfig }) {
    const head: Array<[string, Record<string, string>]> = [];
    const rel = pageData.relativePath
      .replace(/\\/g, '/')
      .replace(/index\.md$/, '')
      .replace(/\.md$/, '.html');
    const canonical = `${SITE_META.domain}/${rel}`.replace(/([^:]\/)\/+/g, '$1');
    head.push(['link', { rel: 'canonical', href: canonical }]);
    head.push(['meta', { property: 'og:url', content: canonical }]);
    const pageTitle = pageData.title ? `${pageData.title} | ${SITE_META.brandName}` : `${SITE_META.brandName} — 2027机场排行榜与机场推荐中心`;
    const pageDesc = pageData.description || SITE_META.description;
    head.push(['meta', { property: 'og:title', content: pageTitle }]);
    head.push(['meta', { property: 'og:description', content: pageDesc }]);

    // Organization & WebSite schema on homepage
    if (rel === '') {
      head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              name: SITE_META.brandName,
              alternateName: SITE_META.brandEn,
              url: SITE_META.domain,
              description: SITE_META.description,
            },
            {
              '@type': 'WebSite',
              name: SITE_META.brandName,
              url: SITE_META.domain,
              inLanguage: 'zh-CN',
              potentialAction: {
                '@type': 'SearchAction',
                target: `${SITE_META.domain}/?q={search_term_string}`,
                'query-input': 'required name=search_term_string',
              },
            },
          ],
        }),
      ]);
    } else {
      // BreadcrumbList + Article/Collection schema based on frontmatter
      const segments = rel.split('/').filter(Boolean);
      const itemListElement = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_META.domain}/` },
      ];
      let acc = '';
      segments.forEach((seg, idx) => {
        acc += `${seg}/`;
        itemListElement.push({
          '@type': 'ListItem',
          position: idx + 2,
          name: idx === segments.length - 1 ? (pageData.title || seg) : seg,
          item: `${SITE_META.domain}/${acc}`.replace(/\.html\/$/, '.html'),
        });
      });

      const schemaType = pageData.frontmatter.schemaType || 'Article';
      const graph: any[] = [
        {
          '@type': 'BreadcrumbList',
          itemListElement,
        },
      ];
      if (schemaType === 'Article') {
        graph.push({
          '@type': 'Article',
          headline: pageData.title || SITE_META.brandName,
          description: pageDesc,
          dateModified: pageData.frontmatter.updatedAt || SITE_META.lastVerifiedDate,
          author: { '@type': 'Organization', name: SITE_META.brandName },
          publisher: { '@type': 'Organization', name: SITE_META.brandName, url: SITE_META.domain },
          mainEntityOfPage: canonical,
        });
      }
      if (Array.isArray(pageData.frontmatter.faq) && pageData.frontmatter.faq.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: pageData.frontmatter.faq.map((f: { q: string; a: string }) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        });
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })]);
    }
    void siteConfig;
    return head;
  },
  themeConfig: {
    siteTitle: SITE_META.brandName,
  },
});
