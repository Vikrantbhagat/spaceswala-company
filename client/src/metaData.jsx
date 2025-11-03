// src/metadata.jsx

const siteBaseURL = "https://spaceswala.com";

const metadata = {
  default: {
    title: "Spaceswala | Smart Real Estate Solutions in India",
    description:
      "Spaceswala is India’s trusted real estate platform offering modern properties, developer insights, and smart home investment solutions.",
    image: `${siteBaseURL}/og/default-thumbnail.png`,
    url: siteBaseURL,
  },

  about: {
    title: "About Us | Spaceswala",
    description:
      "Learn more about Spaceswala — India’s trusted platform for smart real estate solutions, connecting developers, buyers, and brokers.",
    image: `${siteBaseURL}/og/about-thumbnail.png`,
    url: `${siteBaseURL}/aboutus`,
  },

  properties: {
    title: "Properties | Spaceswala",
    description:
      "Discover luxury homes, modern apartments, and investment-ready properties in India’s top locations with Spaceswala.",
    image: `${siteBaseURL}/og/properties-thumbnail.png`,
    url: `${siteBaseURL}/properties`,
  },

};

export default metadata;
