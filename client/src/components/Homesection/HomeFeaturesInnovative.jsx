import React from "react";
import { ArrowRight, Shield, Users, Building2, Star } from "lucide-react";
import { motion } from "framer-motion";

// Features (The company's selling points, re-framed as "News" items)
const features = [
  {
    title: "Chosen by Clients: Trusted by Thousands",
    desc: "Over 25,000 satisfied clients rely on Spaceswala for verified and secure property transactions.",
    icon: <Shield className="w-6 h-6" />,
  },
  {
    title: "Launching Today: Expert Team Ready",
    desc: "A dedicated team of consultants and support staff ready to help you at every step.",
    icon: <Users className="w-6 h-6" />,
  },
  {
    title: "Spaceswala Announces Verified Listings",
    desc: "Every property is verified by our in-house team for authenticity and legal clearance.",
    icon: <Building2 className="w-6 h-6" />,
  },
  {
    title: "Top-Tier: Consistent High Ratings",
    desc: "Consistent 4.8+ ratings across users for transparency and service quality.",
    icon: <Star className="w-6 h-6" />,
  },
];

// Stats (Transformed into the large, centered display like the Q2 results)
const stats = [
  { value: "25K+", label: "Happy Clients" },
  { value: "10K+", label: "Verified Properties" },
  { value: "500+", label: "Expert Agents" },
  { value: "4.8/5", label: "Average Rating" },
];

// Background Images for the large blocks
const bgImages = {
  newsSection:
    "https://media.istockphoto.com/id/2197568906/photo/real-estate-agent-delivering-sample-homes-to-customers-mortgage-loan-contracts-make-a.jpg?s=1024x1024&w=is&k=20&c=JCoGo29R-PUDGPMudA-D7PdGG9ER6zURXYcqSKDftaw=",
  metrics:
    "https://media.istockphoto.com/id/2198966747/photo/couple-closing-real-estate-contract-with-real-estate-agent.jpg?s=2048x2048&w=is&k=20&c=Nw6RVxH2yisDs-9cZ4Vi0vl0O0zfRDW9-8V8cN-woBA=",
  testimonial:
    "https://media.istockphoto.com/id/2174014921/photo/real-estate-agent-giving-a-man-the-keys-to-his-new-home.jpg?s=2048x2048&w=is&k=20&c=9UyNNMQkiuGtxilm-YdHe51mFce-KpFb5qcSpifzyNY=",
  cta:
    "https://media.istockphoto.com/id/2207356701/photo/business-hand-showing-futuristic-skyline-with-finance-graph-smart-city-concept-economic.jpg?s=2048x2048&w=is&k=20&c=pEFw8aVs6x0VoMiBtFZFXgYU56TUWZTqr5OGIGGfa3k=",
  statsSection:
    "https://media.istockphoto.com/id/1483319549/photo/percentage-and-house-sign-symbol-icon-wooden-on-wood-table-concepts-of-home-interest-real.jpg?s=2048x2048&w=is&k=20&c=SQbDE3ydGcVqRIIasnpxk9EUn5wnQT24wjYzGzwwJS0=",
};

// --- Animation Variants: Delayed Bounce and Tilt Entrance ---

// Animation variants for the overall grid (staggered appearance)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    // Stagger children creates the "building up" effect
    transition: { staggerChildren: 0.1, duration: 0.6 },
  },
};

// New transition settings for a slower, more deliberate feel
// Decreased stiffness (120 -> 60) and increased damping (10 -> 15) for a slower, smoother spring
const transitionSettings = { type: "spring", stiffness: 60, damping: 15 };

// Unified Delayed Bounce and Tilt variant for all blocks
const itemBounceVariant = {
  hidden: { 
    y: -50, // Start slightly above
    opacity: 0,
    scale: 0.8, // Start smaller
    rotate: -5, // Slight tilt
    boxShadow: "0 5px 15px rgba(0,0,0,0)"
  },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    rotate: 0,
    boxShadow: "0 15px 40px rgba(0,0,0,0.25)", // Stronger final shadow
    transition: transitionSettings,
  },
};

// Framer Motion Hover Effects
const hoverScale = { scale: 1.02, transition: { duration: 0.3 } };
const statHoverScale = { scale: 1.05, boxShadow: "0 8px 25px rgba(0,0,0,0.25)", transition: { duration: 0.3 } };
const listHover = { x: 5, backgroundColor: "rgba(255, 255, 255, 0.1)", transition: { duration: 0.3 } };

const App = () => {
  return (
    <section className="bg-gray-50 py-16 font-sans min-h-[100vh] flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 w-full">
        {/*
          The overall grid uses the containerVariants and is set to replay (once: false) on scroll
        */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-0 overflow-hidden shadow-2xl rounded-xl"
          variants={containerVariants}
          initial="hidden"
          // This ensures the animation plays when the user scrolls the element into view and replays (once: false)
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
        >
          {/* 1. Left – News Section (Uses the new Bounce variant) */}
          <motion.div
            variants={itemBounceVariant}
            className="lg:col-span-1 p-8 text-white bg-cover bg-center relative min-h-[500px]"
            style={{ backgroundImage: `url("${bgImages.newsSection}")` }}
          >
            <div className="absolute inset-0 bg-black opacity-70 rounded-l-xl lg:rounded-l-none"></div>
            <div className="relative z-10">
              {/* Changed font-extrabold to font-semibold */}
              <h2 className="text-3xl font-semibold mb-6 border-b border-amber-500 pb-3">
                In the News
              </h2>
              {/* Internal list stagger animation */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {features.map((f, idx) => (
                  <motion.div
                    key={idx}
                    variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } } }}
                    whileHover={listHover}
                    className="group cursor-pointer py-4 px-3 border-b border-amber-700 last:border-b-0 rounded-md"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-sm font-semibold">{f.title}</h3>
                        <p className="text-xs text-amber-200 mt-1 opacity-80">{f.desc}</p>
                      </div>
                      <ArrowRight className="w-5 h-5 opacity-70 group-hover:translate-x-1 transition duration-300 ml-4" />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* 2. Middle Column Container (Grid of 2 items) */}
          <div className="lg:col-span-1 grid grid-rows-2">
            {/* 2a. Metrics (Uses the new Bounce variant) */}
            <motion.div
              variants={itemBounceVariant}
              whileHover={hoverScale}
              className="p-8 text-white bg-cover bg-center relative flex flex-col justify-center items-center cursor-pointer min-h-[250px]"
              style={{ backgroundImage: `url("${bgImages.metrics}")` }}
            >
              <div className="absolute inset-0 bg-purple-900 opacity-80"></div>
              <div className="relative z-10 text-center">
                <h3 className="text-sm font-semibold uppercase text-purple-200 mb-1 tracking-widest">
                  Spaceswala Impact
                </h3>
                {/* Changed font-extrabold to font-semibold */}
                <h2 className="text-3xl font-semibold leading-tight">
                  Client & Property Metrics
                </h2>
                <p className="text-xs mt-2 text-purple-300 opacity-75">
                  Updated: October 2025
                </p>
              </div>
            </motion.div>

            {/* 2b. Testimonial (Uses the new Bounce variant) */}
            <motion.div
              variants={itemBounceVariant}
              whileHover={hoverScale}
              className="p-8 text-white bg-cover bg-center relative flex flex-col justify-center min-h-[250px]"
              style={{ backgroundImage: `url("${bgImages.testimonial}")` }}
            >
              {/* Adjusted overlay and text color for readability */}
              <div className="absolute inset-0 bg-blue-950 opacity-85"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="text-yellow-400 fill-yellow-400" />
                  <span className="text-sm text-white font-semibold">4.9 / 5 Review</span>
                </div>
                {/* Changed font-light to font-normal */}
                <p className="text-lg text-white italic mb-4 font-normal">
                  “Professional service, fast response, smooth documentation. Highly recommend Spaceswala!”
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="https://i.pravatar.cc/64?img=12"
                    className="w-10 h-10 rounded-full object-cover border-2 border-white"
                    alt="client"
                  />
                  <div>
                    <h4 className="text-sm text-white font-semibold">Sneha R.</h4>
                    <p className="text-xs text-blue-200 opacity-80">Homeowner</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 3. Right Column Container (Grid of 2 items) */}
          <div className="lg:col-span-1 grid grid-rows-2">
            {/* 3a. CTA (Uses the new Bounce variant) */}
            <motion.div
              variants={itemBounceVariant}
              whileHover={hoverScale}
              className="p-8 text-white bg-cover bg-center relative min-h-[250px]"
              style={{ backgroundImage: `url("${bgImages.cta}")` }}
            >
              <div className="absolute inset-0 bg-gray-900 opacity-70"></div>
              <div className="relative z-10">
                {/* Changed font-bold to font-semibold */}
                <h3 className="text-2xl font-semibold mb-4 leading-snug">
                  The Future of Property: Simplified
                </h3>
                <p className="text-sm mb-6 text-gray-300">
                  Verified listings | Legal support | Transparent deals.
                </p>
                <button className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 shadow-lg">
                    Start Your Search <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </div>
            </motion.div>

            {/* 3b. Stats (Uses the new Bounce variant) */}
            <motion.div
              variants={itemBounceVariant}
              className="p-8 bg-cover bg-center relative text-white min-h-[250px] flex flex-col justify-center"
              style={{ backgroundImage: `url("${bgImages.statsSection}")` }}
            >
              {/* Enforced darker background for contrast with stat cards */}
              <div className="absolute inset-0 bg-slate-900 opacity-85"></div>
              <div className="relative z-10">
                {/* Changed font-bold to font-semibold */}
                <h3 className="text-xl font-semibold mb-6 border-b border-slate-700 pb-2">
                  Why choose Spaceswala?
                </h3>
                {/* Internal stat card stagger animation */}
                <motion.div
                  className="grid grid-cols-2 gap-4"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {stats.map((s, i) => (
                    <motion.div
                      key={i}
                      variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } } }}
                      whileHover={statHoverScale}
                      className="text-center bg-white p-4 rounded-lg shadow-xl cursor-pointer text-gray-800"
                    >
                      {/* Changed font-bold to font-semibold */}
                      <p className="text-2xl font-semibold text-indigo-600 mb-1">
                        {s.value}
                      </p>
                      {/* Changed font-medium to font-normal */}
                      <p className="text-xs font-normal">{s.label}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default App;
