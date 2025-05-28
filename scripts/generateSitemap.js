import fs from 'fs';
import path from 'path';
import { SPASitemapService, spaRoutes } from '../src/services/spaSitemapService.js';
import { blogPosts } from '../src/data/blogPosts.js';

// Generate sitemap during build
const generateSitemap = () => {
  const sitemapService = new SPASitemapService('https://yackx-blog.vercel.app');
  const sitemapXML = sitemapService.generateSPASitemap(spaRoutes, blogPosts);

  // Write to public folder
  const publicDir = path.join(process.cwd(), 'public');
  const sitemapPath = path.join(publicDir, 'sitemap.xml');

  fs.writeFileSync(sitemapPath, sitemapXML);
  console.log('✅ Sitemap generated successfully at:', sitemapPath);
};

generateSitemap();
