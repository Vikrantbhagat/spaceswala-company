// src/components/ComponentWrapper.jsx
import React from "react";
import EnhancedSeo from "./EnhancedSeo";
import metadata from "../metaData.js";

const ComponentWrapper = ({ children, route }) => {
  const meta = metadata[route];

  if (!meta) {
    console.warn(`⚠️ No metadata found for route: ${route}`);
    return children;
  }

  return (
    <>
      <EnhancedSeo {...meta} />
      {children}
    </>
  );
};

export default ComponentWrapper;
