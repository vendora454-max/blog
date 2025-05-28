import { Helmet } from 'react-helmet-async';

const SEO = ({
  title = "Yackx-Dev Blog | Full Stack Developer Insights & Tutorials",
  description = "Explore in-depth tutorials, coding insights, and tech articles by Yackx-Dev. Learn Laravel, React, Flutter, and modern web development techniques.",
  keywords = "software developer blog, web development tutorials, Laravel, React, Flutter",
  image = "/og-image.png",
  url = "https://yackx.vercel.app/",
  type = "website"
}) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />

      {/* Twitter */}
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Canonical */}
      <link rel="canonical" href={url} />
    </Helmet>
  );
};

export default SEO;
