import React, { useState } from "react";
import { CheckCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const housekeepingPlans = [
  {
    name: "Basic Care",
    tagline: "Perfect for small apartments",
    price: "₹899/week",
    description: "(All essential cleaning services included)",
    features: [
      "Dusting & Sweeping",
      "Floor Mopping",
      "Furniture Cleaning",
      "Bathroom Wipe & Sanitize",
      "Kitchen Counter Cleaning",
    ],
    extras: [
      "Recommended for singles or small families",
      "Takes 2–3 hours per session",
      "Eco-friendly cleaning solutions used",
    ],
    button: "Book Now",
    highlight: false,
    color: "bg-white",
  },
  {
    name: "Standard Care",
    tagline: "Most popular among families",
    price: "₹1,499/week",
    description: "(Deep cleaning + extra care areas)",
    features: [
      "All Basic Care services",
      "Deep Bathroom Cleaning",
      "Kitchen Deep Clean (tiles, chimney)",
      "Window & Balcony Cleaning",
      "Trash Removal",
    ],
    extras: [
      "Recommended for working professionals or families",
      "Takes 3–4 hours per session",
      "Includes disinfectant treatment",
    ],
    button: "Book Now",
    highlight: true,
    color: "bg-yellow-50",
  },
  {
    name: "Premium Service",
    tagline: "For premium apartments & villas",
    price: "₹2,999/week",
    description: "(Complete sanitization & full care)",
    features: [
      "All Standard Care services",
      "Full Home Sanitization",
      "Sofa & Carpet Vacuuming",
      "Appliance Cleaning (Fridge, Microwave, etc.)",
      "Laundry & Bed Linen Change",
    ],
    extras: [
      "Recommended for luxury apartments & villas",
      "Takes 4–5 hours daily",
      "Includes premium organic cleaners",
    ],
    button: "Book Now",
    highlight: false,
    color: "bg-white",
  },
  {
    name: "Custom Plan",
    tagline: "Tailored cleaning solutions",
    price: "Custom Pricing",
    description: "(Get your personalized housekeeping plan)",
    features: [
      "Flexible scheduling & frequency",
      "Custom room prioritization",
      "Dedicated housekeeping team",
      "Premium organic cleaning supplies",
      "24/7 support & coordination",
    ],
    extras: [
      "Perfect for offices, hotels, or custom home needs",
      "Dedicated support manager",
      "Flexible billing & plan duration",
    ],
    button: "Inquire Now",
    highlight: false,
    color: "bg-white",
  },
];

const HousekeepingPricing = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-semibold text-gray-800 mb-6">
          🧹 Our Housekeeping Packages
        </h2>
        <p className="text-gray-600 mb-12 text-base md:text-lg">
          Choose a plan that fits your lifestyle — from weekly maintenance to
          full-service daily care.
        </p>

        {/* Animated Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {housekeepingPlans.map((plan, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
              className={`rounded-2xl shadow-md hover:shadow-2xl cursor-pointer transition-all duration-300 p-8 flex flex-col justify-between ${plan.color} ${
                plan.highlight
                  ? "border-2 border-yellow-500 relative"
                  : "border border-gray-200"
              }`}
              onClick={() => setSelectedPlan(plan)}
            >
              {plan.highlight && (
                <div className="absolute top-3 right-3 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  RECOMMENDED
                </div>
              )}

              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4">{plan.tagline}</p>
                <h4 className="text-3xl font-bold text-yellow-600 mb-1">
                  {plan.price}
                </h4>
                <p className="text-gray-500 text-sm mb-6">
                  {plan.description}
                </p>

                <ul className="space-y-3 text-left">
                  {plan.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start text-gray-700 text-sm"
                    >
                      <CheckCircle className="text-green-500 w-5 h-5 mr-2 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className={`mt-8 w-full py-3 rounded-full font-semibold transition-all duration-200 ${
                  plan.highlight
                    ? "bg-yellow-500 text-white hover:bg-yellow-600"
                    : "bg-teal-600 text-white hover:bg-teal-700"
                }`}
              >
                {plan.button}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Popup Modal with Animation */}
      <AnimatePresence>
        {selectedPlan && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative"
              initial={{ scale: 0.7, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 30 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 20,
              }}
            >
              <button
                onClick={() => setSelectedPlan(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
              >
                <X size={24} />
              </button>

              <h3 className="text-3xl font-semibold text-gray-800 mb-2">
                {selectedPlan.name}
              </h3>
              <p className="text-gray-500 mb-4">{selectedPlan.tagline}</p>
              <h4 className="text-2xl font-bold text-yellow-600 mb-2">
                {selectedPlan.price}
              </h4>
              <p className="text-sm text-gray-600 mb-6">
                {selectedPlan.description}
              </p>

              <h5 className="font-semibold text-gray-800 mb-2">Includes:</h5>
              <ul className="space-y-2 mb-4 text-left">
                {selectedPlan.features.map((f, i) => (
                  <li key={i} className="flex items-start text-sm text-gray-700">
                    <CheckCircle className="text-green-500 w-4 h-4 mr-2 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              <h5 className="font-semibold text-gray-800 mb-2">
                Additional Info:
              </h5>
              <ul className="space-y-1 text-left text-sm text-gray-600">
                {selectedPlan.extras?.map((e, i) => (
                  <li key={i}>• {e}</li>
                ))}
              </ul>

              <motion.button
                onClick={() => alert(`You selected: ${selectedPlan.name}`)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="mt-6 w-full bg-teal-600 text-white py-3 rounded-full font-semibold hover:bg-teal-700 transition"
              >
                Confirm Booking
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HousekeepingPricing;
