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

// Animation variants for staggered appearance (used for the whole grid)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

// Animation variants for individual items (slide up and fade in)
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// Framer Motion Hover Effects
const hoverScale = { scale: 1.03, transition: { duration: 0.3 } };
const statHoverScale = { scale: 1.05, boxShadow: "0 8px 25px rgba(0,0,0,0.15)", transition: { duration: 0.3 } };
const listHover = { x: 5, backgroundColor: "rgba(255, 255, 255, 0.1)", transition: { duration: 0.3 } };

export default function CompanySection() {
  return (
    <section className="bg-white py-16 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-0 overflow-hidden shadow-2xl"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Left – News Section (Staggered Children for list items) */}
          <div
            className="lg:col-span-1 p-8 text-white bg-cover bg-center relative"
            style={{ backgroundImage: `url("${bgImages.newsSection}")` }}
          >
            <div className="absolute inset-0 bg-black opacity-60"></div>
            <div className="relative z-10">
              <h2 className="text-3xl font-extrabold mb-6 border-b border-amber-500 pb-3">
                In the news 📰
              </h2>
              {/* Feature items use staggering and hover animation */}
              <motion.div 
                variants={containerVariants} 
                initial="hidden" 
                animate="visible"
              >
                {features.map((f, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    whileHover={listHover}
                    className="group cursor-pointer py-6 px-4 border-b border-amber-700 last:border-b-0"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-sm font-semibold">{f.title}</h3>
                        <p className="text-xs text-amber-200 mt-1">{f.desc}</p>
                      </div>
                      <ArrowRight className="w-5 h-5 opacity-70 group-hover:translate-x-1 transition duration-300" />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Middle Column */}
          <div className="lg:col-span-1 grid grid-rows-2">
            {/* Metrics (Uses itemVariants for initial entrance) */}
            <motion.div
              variants={itemVariants}
              whileHover={hoverScale}
              className="p-8 text-white bg-cover bg-center relative flex flex-col justify-center items-center"
              style={{ backgroundImage: `url("${bgImages.metrics}")` }}
            >
              <div className="absolute inset-0 bg-purple-900 opacity-80"></div>
              <div className="relative z-10 text-center">
                <h3 className="text-sm font-semibold uppercase text-purple-200 mb-1 tracking-wide">
                  Spaceswala Impact
                </h3>
                <h2 className="text-2xl font-bold leading-tight">
                  Client & Property Metrics
                </h2>
                <p className="text-xs mt-1 text-purple-300">
                  Updated: October 2025
                </p>
              </div>
            </motion.div>

            {/* Testimonial (Uses itemVariants for initial entrance) */}
            <motion.div
              variants={itemVariants}
              whileHover={hoverScale}
              className="p-6 text-white bg-cover bg-center relative"
              style={{ backgroundImage: `url("${bgImages.testimonial}")` }}
            >
              <div className="absolute inset-0 bg--950 opacity-85"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="text-yellow-400" />
                  <span className="text-sm text-gray-900 font-semibold">4.9 / 5 Review</span>
                </div>
                <p className="text-sm text-gray-900 italic mb-4">
                  “Professional service, fast response, smooth documentation.
                  Highly recommend Spaceswala!”
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="https://i.pravatar.cc/64?img=12"
                    className="w-8 h-8 rounded-full"
                    alt="client"
                  />
                  <div>
                    <h4 className="text-sm text-gray-900 font-semibold">Sneha R.</h4>
                    <p className="text-xs text-gray-900 text-purple-300">Homeowner</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1 grid grid-rows-2">
            {/* CTA (Uses itemVariants for initial entrance) */}
            <motion.div
              variants={itemVariants}
              whileHover={hoverScale}
              className="p-8 text-white bg-cover bg-center relative"
              style={{ backgroundImage: `url("${bgImages.cta}")` }}
            >
              <div className="absolute inset-0 bg-gray-900 opacity-70"></div>
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-3">
                  The Future of Property: Simplified
                </h3>
                <p className="text-sm mb-6">
                  Verified listings | Legal support | Transparent deals.

                  <Users className="w-5 h-5 text-green-400 mt-1" />
                  <p className="text-xs">
                    Dedicated support team ready to assist you through every step of your property journey.
                  </p>

                  <Building2 className="w-5 h-5 text-blue-400 mt-1" />
                  <p className="text-xs">
                    Transparent property deals with clear pricing and documentation.
                  </p>

                  <Star className="w-5 h-5 text-pink-400 mt-1" />
                  <p className="text-xs">
                    Consistently high-rated services by thousands of happy clients.
                  </p>
                </p>
              </div>
            </motion.div>

            {/* Stats (Uses itemVariants for initial entrance, inner stats use hover animation) */}
            <motion.div
              variants={itemVariants}
              className="p-6 bg-cover bg-center relative"
              style={{ backgroundImage: `url("${bgImages.statsSection}")` }}
            >
              <div className="absolute inset-0 bg-gray opacity-80"></div>
              <div className="relative z-10">
                <h3 className="text-lg font-bold mb-4">
                  Why choose Spaceswala?
                </h3>
                {/* Stat cards use staggering and individual hover animation */}
                <motion.div 
                    className="grid grid-cols-2 gap-4"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                  {stats.map((s, i) => (
                    <motion.div 
                        key={i} 
                        variants={itemVariants}
                        whileHover={statHoverScale}
                        className="text-center bg-gray-100 p-3 rounded shadow-md cursor-pointer"
                    >
                      <p className="text-xl font-bold text-blue-600">
                        {s.value}
                      </p>
                      <p className="text-xs">{s.label}</p>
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
}