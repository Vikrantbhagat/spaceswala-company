import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import housekeepingData from "./HouseKeepingData";
import HousekeepingPlans from "./HousekeepingPlans";

const HouseKeeping = () => {
  const navigate = useNavigate();

  const handleCardClick = (id) => {
    navigate(`/housekeeping/${id}`);
  };

  return (
    <div className="mt-20">
      {/* 🏠 Hero Section */}
      <section
        className="relative h-[70vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/1200x/40/4e/a9/404ea942258441ef89d52ed5e4923c68.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-blue-900/30 to-black/70"></div>

        <motion.div
          className="relative z-10 max-w-3xl text-center space-y-6 px-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl sm:text-6xl font-extralight text-white">
            Spaceswala <span className="text-[#3BAFDA]">Housekeeping</span> Services
          </h1>
          <p className="text-xl sm:text-2xl font-light leading-relaxed text-gray-200">
            Premium cleaning and property care — because your space deserves nothing less than perfection.
          </p>
        </motion.div>
      </section>

      {/* 🧹 Services Grid */}
      <section id="packages" className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-10 text-blue-800">
          Our Housekeeping Packages
        </h2>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
          {housekeepingData.map((service) => (
            <motion.div
              key={service.id}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all cursor-pointer"
              onClick={() => handleCardClick(service.id)}
            >
              <img
                src={service.image}
                alt={service.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-yellow-600 font-medium mb-4">
                  ₹{service.price} • {service.duration}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ✅ Include Housekeeping Plans Section */}
      <HousekeepingPlans />

      {/* ⭐ WHY CHOOSE US Section */}
      <section className="bg-pink-50 py-20">
        <div className="max-w-6xl mx-auto text-center px-6">
          <p className="text-blue-500 font-semibold uppercase tracking-wide mb-2">
            Why Choose Us
          </p>
          <h2 className="text-lg md:text-2xl font-light text-gray-800 mb-12 font-['Outfit'] tracking-wide">
            Spaceswala provides premium housekeeping and residential cleaning
            services for your comfort and peace of mind.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {[
              {
                img: "https://cdn-icons-png.flaticon.com/512/3964/3964979.png",
                title: "Experienced Employees",
                text: "Our skilled team ensures spotless cleaning and reliable service every time.",
              },
              {
                img: "https://cdn-icons-png.flaticon.com/512/190/190411.png",
                title: "100% Guarantee",
                text: "We stand behind our work — your satisfaction is always guaranteed.",
              },
              {
                img: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
                title: "Flat Rate Pricing",
                text: "Transparent, upfront pricing — no hidden costs or surprises.",
              },
              {
                img: "https://cdn-icons-png.flaticon.com/512/2975/2975175.png",
                title: "We Supply Everything",
                text: "We bring all cleaning supplies — you just sit back and relax.",
              },
            ].map((f, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <img src={f.img} alt={f.title} className="h-20 mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {f.title}
                </h3>
                <p className="text-gray-600 text-sm">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 💬 FAQ Section */}
      <section className="py-20 bg-white border-t">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Here to <span className="text-yellow-500">help</span>
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "Can I ask for special requests or focus on specific areas?",
                  a: "Absolutely! You can inform our cleaners about areas you'd like extra attention before your scheduled cleaning.",
                },
                {
                  q: "How often should I schedule deep cleaning?",
                  a: "We recommend scheduling deep cleaning every 2–3 months to maintain hygiene and freshness in your home.",
                },
                {
                  q: "Are your cleaners insured and verified?",
                  a: "Yes, all our staff are verified, insured, and trained professionals you can trust.",
                },
                {
                  q: "Are your cleaning products pet and child safe?",
                  a: "We use eco-friendly, non-toxic products that are safe for both pets and children.",
                },
                {
                  q: "What makes your service different?",
                  a: "Our focus on satisfaction, transparent pricing, and professional quality makes us stand out.",
                },
              ].map((item, index) => (
                <details
                  key={index}
                  className="border-b border-gray-200 pb-4 group"
                >
                  <summary className="flex justify-between items-center text-lg font-medium text-gray-800 cursor-pointer">
                    {item.q}
                    <span className="text-yellow-500 text-xl font-bold transition-all duration-200 group-open:hidden">
                      +
                    </span>
                    <span className="text-yellow-500 text-xl font-bold transition-all duration-200 hidden group-open:inline">
                      –
                    </span>
                  </summary>
                  <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="https://i.pinimg.com/736x/86/50/58/865058f402bca433833084105d020f8d.jpg"
              alt="Housekeeping help"
              className="rounded-2xl shadow-xl w-full max-w-lg h-[450px] object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default HouseKeeping;
