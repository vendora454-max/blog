import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SEORoute = ({ title, description, children }) => {
  const location = useLocation();

  useEffect(() => {
    // Update document title
    document.title = title || 'Yackx-Dev Blog';

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description || 'Full Stack Developer Blog');
    }

    // Update canonical URL
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `https://yackx.vercel.app${location.pathname}`);
    }

    // Track page view for analytics
    if (window.gtag) {
      window.gtag('config', 'G-43LR0N6PWV', {
        page_title: title,
        page_location: `https://yackx.vercel.app${location.pathname}`,
      });
    }
  }, [location, title, description]);

  return children;
};

export default SEORoute;
