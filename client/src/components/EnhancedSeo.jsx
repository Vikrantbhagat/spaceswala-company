// src/components/EnhancedSEO.jsx
import React from "react";
import { Helmet } from "react-helmet-async";

const EnhancedSEO = ({ title, description, image, url }) => {
  const siteName = "Spaceswala";
  const defaultImage = "https://spaceswala.com/thumbnail.png";

  return (
    <Helmet>
      {/* ✅ Basic Meta */}
      <title>{title}</title>
      <meta name="description" content={description} />

      {/* ✅ Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image || defaultImage} />
      <meta property="og:url" content={url} />

      {/* ✅ Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image || defaultImage} />
    </Helmet>
  );
};

export default EnhancedSEO;
