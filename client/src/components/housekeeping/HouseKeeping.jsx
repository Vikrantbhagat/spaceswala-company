// src/components/HouseKeeping.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import housekeepingData from "./HouseKeepingData";

const HouseKeeping = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <div className="mt-20">
      {/* Hero Section */}
         <section
  className="relative h-[70vh] flex items-center justify-center bg-cover bg-center"
  style={{
    backgroundImage:
      "url('https://i.pinimg.com/1200x/40/4e/a9/404ea942258441ef89d52ed5e4923c68.jpg')",
  }}
>
  {/* Overlay with gradient tint */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-blue-900/30 to-black/70"></div>

  {/* Hero Content */}
  <div className="relative z-10 max-w-3xl text-white text-center space-y-5 px-6 font-inter">
    <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight drop-shadow-xl">
      Spaceswala <span className="text-[#3BAFDA]">Housekeeping</span> Services
    </h1>

    <p className="text-lg md:text-xl font-normal leading-relaxed text-gray-200">
      Premium cleaning and property care — because your space deserves
      nothing less than perfection.
    </p>
  </div>
</section>



      {/* Services Grid */}
      <section id="packages" className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-10 text-blue-800">
          Our Housekeeping Packages
        </h2><br></br>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
          {housekeepingData.map((service) => (
            <motion.div
              key={service.id}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all cursor-pointer"
              onClick={() => setSelectedService(service)}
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

      {/* WHY CHOOSE US Section */}
      <section className="bg-pink-50 py-20">
        <div className="max-w-6xl mx-auto text-center px-6">
          <p className="text-blue-500 font-semibold uppercase tracking-wide mb-2">
            Why Choose Us
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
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

          <Link
            to="/services"
            className="inline-block bg-blue-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-white-600 transition-all shadow-md"
          >
            View Our Services
          </Link>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl w-[90%] md:w-[80%] lg:w-[70%] h-[80vh] flex overflow-hidden relative"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-3 right-3 bg-gray-200 p-2 rounded-full hover:bg-gray-300"
              >
                <X size={20} />
              </button>

              {/* Left Sidebar - Related */}
              <div className="hidden md:flex flex-col w-1/4 bg-gray-100 p-4 overflow-y-auto">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                  Related Services
                </h3>
                {housekeepingData
                  .filter((s) => s.id !== selectedService.id)
                  .map((related) => (
                    <div
                      key={related.id}
                      onClick={() => setSelectedService(related)}
                      className="cursor-pointer mb-4 group"
                    >
                      <img
                        src={related.image}
                        alt={related.title}
                        className="h-24 w-full object-cover rounded-lg group-hover:opacity-80 transition"
                      />
                      <p className="text-sm mt-2 font-medium text-gray-700 group-hover:text-yellow-600">
                        {related.title}
                      </p>
                    </div>
                  ))}
              </div>

              {/* Right Content */}
              <div className="flex-1 p-6 overflow-y-auto">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-60 object-cover rounded-lg mb-6"
                />
                <h2 className="text-2xl font-bold mb-3 text-gray-800">
                  {selectedService.title}
                </h2>
                <p className="text-gray-700 mb-4">{selectedService.description}</p>

                <p className="text-yellow-600 font-semibold mb-3">
                  ₹{selectedService.price} • {selectedService.duration}
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">
                      Features
                    </h3>
                    <ul className="list-disc list-inside text-gray-700 text-sm">
                      {selectedService.features.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">
                      Benefits
                    </h3>
                    <ul className="list-disc list-inside text-gray-700 text-sm">
                      {selectedService.benefits.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="text-lg font-semibold mb-2 text-gray-800">
                    How It Works
                  </h3>
                  <ol className="list-decimal list-inside text-gray-700 text-sm">
                    {selectedService.howItWorks.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ✅ FAQ Section */}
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
                <details key={index} className="border-b border-gray-200 pb-4 group">
                  <summary className="flex justify-between items-center text-lg font-medium text-gray-800 cursor-pointer">
                    {item.q}
                    <span className="text-yellow-500 group-open:rotate-45 transition-transform duration-200">
                      +
                    </span>
                  </summary>
                  <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>

            {/* <a
              href="/faq"
              className="inline-block mt-8 border border-yellow-500 text-yellow-600 px-6 py-2 rounded-full font-semibold hover:bg-yellow-500 hover:text-white transition-all"
            >
              ALL FAQS
            </a> */}
          </div>

          {/* Right Side - Image */}
          <div className="flex justify-center">
            <img
              src="https://i.pinimg.com/1200x/63/55/d1/6355d191c4dee728a8e3f8bfa0445a78.jpg"
              alt="Housekeeping help"
              className="rounded-2xl shadow-xl w-full max-w-lg h-[450px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* ✅ Testimonials Carousel */}
      <section className="bg-pink-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-blue-500 font-semibold uppercase tracking-wide mb-3">
            Customer Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
            What Our Clients Say
          </h2>

          <div className="relative overflow-hidden">
            <div className="flex animate-scroll gap-8">
              {[
                {
                  name: "Aarav Mehta",
                  location: "Mumbai, IN",
                  review:
                    "Spaceswala transformed my flat! The team was punctual, professional, and left everything spotless.",
                },
                {
                  name: "Priya Sharma",
                  location: "Pune, IN",
                  review:
                    "Fantastic service! The staff was polite and efficient. My kitchen and bathrooms have never been cleaner.",
                },
                {
                  name: "Rahul Nair",
                  location: "Bangalore, IN",
                  review:
                    "Very happy with their professional cleaning team. The results exceeded my expectations!",
                },
                {
                  name: "Sneha Kapoor",
                  location: "Delhi, IN",
                  review:
                    "Excellent housekeeping! They use eco-friendly products and deliver a five-star experience every time.",
                },
                {
                  name: "Rohan Patel",
                  location: "Ahmedabad, IN",
                  review:
                    "I've tried many services before, but Spaceswala stands out for its attention to detail.",
                },
              ].map((t, i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all w-[300px] flex-shrink-0"
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{t.name}</h3>
                  <p className="text-sm text-gray-500 mb-3">{t.location}</p>
                  <div className="flex justify-center mb-3 text-blue-500">
                    {"★★★★★".split("").map((s, index) => (
                      <span key={index}>{s}</span>
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{t.review}</p>
                </div>
              ))}
            </div>
          </div>

          <style>
            {`
              @keyframes scroll {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .animate-scroll {
                display: flex;
                width: max-content;
                animation: scroll 25s linear infinite;
              }
            `}
          </style>
        </div>
      </section>
    </div>
  );
};

export default HouseKeeping;
