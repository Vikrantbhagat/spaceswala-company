import React from "react";
import { Helmet } from "react-helmet-async";

const EnhancedSeo = ({ 
  title, 
  description, 
  image, 
  url, 
  componentName,
  type = "website",
  siteName = "Spaceswala"
}) => {
  const fullUrl = url || window.location.href;
  const fullTitle = `${title} | ${siteName}`;
  
  return (
    <Helmet>
      {/* Basic Meta */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={`spaceswala, real estate, ${componentName}, property, india`} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:locale" content="en_IN" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@spaceswala" />
      <meta name="twitter:creator" content="@spaceswala" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={`${componentName} - ${title}`} />
      
      {/* WhatsApp Sharing */}
      <meta property="og:image:secure_url" content={image} />
      <meta property="og:image:alt" content={`${componentName} - ${title}`} />
      
      {/* LinkedIn */}
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="627" />
      
      {/* Additional Meta for Better Sharing */}
      <meta name="author" content={siteName} />
      <meta name="robots" content="index, follow" />
      <meta name="theme-color" content="#3BAFDA" />
      
      {/* Structured Data for Rich Snippets */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": fullTitle,
          "description": description,
          "url": fullUrl,
          "image": image,
          "publisher": {
            "@type": "Organization",
            "name": siteName,
            "url": "https://spaceswala.com"
          }
        })}
      </script>
    </Helmet>
  );
};

export default EnhancedSeo;