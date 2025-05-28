// SPA-specific sitemap service
export class SPASitemapService {
  constructor(baseUrl = 'https://yackx.vercel.app') {
    this.baseUrl = baseUrl;
    this.useHashRouting = false; // Set to true if using hash routing
  }

  // Generate sitemap for SPA
  generateSPASitemap(routes, blogPosts = []) {
    const urls = [];

    // Add main SPA entry point
    urls.push(this.createSPAUrlEntry({
      path: '/',
      lastmod: new Date().toISOString(),
      changefreq: 'daily',
      priority: '1.0'
    }));

    // Add static routes
    routes.forEach(route => {
      urls.push(this.createSPAUrlEntry(route));
    });

    // Add blog posts
    blogPosts.forEach(post => {
      urls.push(this.createSPABlogPostEntry(post));
    });

    return this.wrapInXML(urls);
  }

  // Create URL entry for SPA routes
  createSPAUrlEntry({ path, lastmod, changefreq, priority }) {
    const fullPath = this.useHashRouting ? `/#${path}` : path;

    return `
  <url>
    <loc>${this.baseUrl}${fullPath}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  }

  // Create URL entry for blog posts in SPA
  createSPABlogPostEntry(post) {
    const path = this.useHashRouting ? `/#/blog/${post.slug}` : `/blog/${post.slug}`;
    const imageXml = post.featuredImage ? `
    <image:image>
      <image:loc>${this.baseUrl}${post.featuredImage}</image:loc>
      <image:title>${post.title}</image:title>
    </image:image>` : '';

    return `
  <url>
    <loc>${this.baseUrl}${path}</loc>
    <lastmod>${post.updatedAt || post.publishedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>${imageXml}
  </url>`;
  }

  // Wrap URLs in XML structure
  wrapInXML(urls) {
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('')}
</urlset>`;
  }

  // Generate sitemap and save to public folder
  async generateAndSave(routes, blogPosts) {
    const sitemapXML = this.generateSPASitemap(routes, blogPosts);

    // In a real app, you'd write this to the public folder during build
    console.log('Generated Sitemap:', sitemapXML);
    return sitemapXML;
  }
}

// SPA Routes configuration
export const spaRoutes = [
  {
    path: '/about',
    lastmod: '2024-01-10T10:00:00+00:00',
    changefreq: 'monthly',
    priority: '0.8'
  },
  {
    path: '/blog',
    lastmod: new Date().toISOString(),
    changefreq: 'daily',
    priority: '0.9'
  },
  {
    path: '/contact',
    lastmod: '2024-01-10T10:00:00+00:00',
    changefreq: 'monthly',
    priority: '0.7'
  },
  {
    path: '/projects',
    lastmod: '2024-01-12T10:00:00+00:00',
    changefreq: 'weekly',
    priority: '0.8'
  },
  {
    path: '/blog/category/laravel',
    lastmod: '2024-01-15T10:00:00+00:00',
    changefreq: 'weekly',
    priority: '0.7'
  },
  {
    path: '/blog/category/react',
    lastmod: '2024-01-14T10:00:00+00:00',
    changefreq: 'weekly',
    priority: '0.7'
  },
  {
    path: '/blog/category/flutter',
    lastmod: '2024-01-13T10:00:00+00:00',
    changefreq: 'weekly',
    priority: '0.7'
  }
];
