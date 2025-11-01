import React from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const PageLayout = ({ children }) => {
  const location = useLocation();

  // ✅ Map each route to its unique background image
  const backgrounds = {
    "/aboutus": "https://i.pinimg.com/1200x/7e/c2/89/7ec2892ef5f1e0d7c147d08404c8eccb.jpg",
    "/properties": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    "/services": "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1600&q=80",
    "/housekeeping": "https://i.pinimg.com/1200x/40/4e/a9/404ea942258441ef89d52ed5e4923c68.jpg",
    "/companyoverview": "https://i.pinimg.com/1200x/29/0a/da/290ada4189c45639090d22966b25379f.jpg",
    "/sustainability": "https://i.pinimg.com/1200x/16/86/8a/16868acd67b8c45788ef95587626ab67.jpg",
    "/corporategovernance": "https://i.pinimg.com/1200x/b4/6e/d3/b46ed3f3ff6258944069a5d75f7905bb.jpg",
    "/featuredproperties": "https://i.pinimg.com/originals/5d/0e/eb/5d0eeb6b0e3d73b2e14f3e79daaa2f84.jpg",
    "/luxuryproperties": "https://images.unsplash.com/photo-1761437855513-62eadb48008d?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=663",
    "/pgcoliving": "https://i.pinimg.com/1200x/00/96/db/0096db400b42fe3d525ee9b683173153.jpg",
    "/sellproperties": "https://i.pinimg.com/1200x/a6/f6/d0/a6f6d078f27076881eeb09e922307d62.jpg",
    "/rentproperties": "https://i.pinimg.com/1200x/36/a4/74/36a4743b0404a2bae459a021e2da4d78.jpg",
    "/affordable": "https://i.pinimg.com/1200x/35/04/2a/35042a4816e3dc44fb8f7a96ce8339b9.jpg",
    "/commercial": "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
    "/projects": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b2ZmaWNlJTIwYnVpbGRpbmd8ZW58MHx8MHx8fDA%3D&w=1000&q=80",
    "/interiordesign": "https://i.pinimg.com/1200x/a6/44/34/a644347405e9e84ba8f19fb5145353b7.jpg",
    "/payrent": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1470&q=80",
  };

  // ✅ Match route or fallback
  const backgroundImage =
    backgrounds[location.pathname] ||
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1920&q=80";

  return (
    <div className="relative min-h-screen">
      {/* ✅ Animated Background Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={backgroundImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      </AnimatePresence>

      {/* ✅ Dark overlay for readability */}
      <div className="relative bg-black/50 min-h-screen">
        {children}
      </div>
    </div>
  );
};

export default PageLayout;
