import React from "react";
import { CheckCircle, Star, Building2, Crown, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

// Updated plan descriptions with slim text tone
const plans = [
  {
    name: "Starter Plan",
    icon: <Building2 className="w-8 h-8 text-indigo-600" />,
    price: "₹499",
    billing: "/ month",
    description:
      "Designed for individual owners who want to list and manage a few spaces with simplicity and visibility.",
    features: [
      "List up to 5 active properties",
      "Basic lead tracking tools",
      "Standard search appearance",
      "Email support (within 24 hours)",
    ],
    accentColor: "indigo",
  },
  {
    name: "Professional Plan",
    icon: <Star className="w-8 h-8 text-teal-600" />,
    price: "₹1499",
    billing: "/ month",
    description:
      "Built for brokers and agencies ready to expand listings, manage leads efficiently, and enhance brand reach.",
    features: [
      "List up to 25 active properties",
      "Smart analytics & insights",
      "Boosted visibility & promotion",
      "Dedicated account manager",
      "Priority API access",
    ],
    highlight: true,
    accentColor: "teal",
  },
  {
    name: "Enterprise Plan",
    icon: <Crown className="w-8 h-8 text-amber-600" />,
    price: "Custom",
    billing: "Pricing",
    description:
      "Ideal for developers and enterprises needing complete control, custom branding, and integrated solutions.",
    features: [
      "Unlimited property listings",
      "End-to-end CRM access",
      "Premium marketing suite",
      "24/7 premium support",
      "Dedicated onboarding",
    ],
    accentColor: "amber",
  },
];

const PricingCard = ({ plan, isHighlight }) => {
  const accentText = `text-${plan.accentColor}-600`;
  const accentBg = `bg-${plan.accentColor}-600 hover:bg-${plan.accentColor}-700`;
  const accentRing = `ring-${plan.accentColor}-500/80`;

  return (
    <motion.div
      whileHover={{ y: isHighlight ? -8 : -4, scale: isHighlight ? 1.01 : 1 }}
      className={`relative p-8 md:p-10 flex flex-col rounded-3xl transition-all duration-300 transform h-full
                  ${isHighlight
                      ? `bg-white shadow-2xl ${accentRing} ring-4 scale-[1.03] z-10`
                      : 'bg-white shadow-xl ring-1 ring-gray-100'
                  }
                  text-center font-light`}
    >
      {isHighlight && (
        <div className="absolute top-0 right-0 -mt-4 -mr-4 px-5 py-1 text-xs font-medium uppercase tracking-wider text-white bg-teal-600 rounded-full shadow-lg transform rotate-3">
          Recommended
        </div>
      )}

      <div className="flex flex-col items-center mb-6">
        {plan.icon}
        <h3 className="text-3xl font-semibold text-gray-900 mt-3 tracking-tight">
          {plan.name}
        </h3>
      </div>

      <div className="mb-8 border-y border-gray-100 py-6">
        <p className="flex items-end justify-center">
          <span className={`text-5xl font-semibold ${accentText}`}>
            {plan.price}
          </span>
          <span className="text-xl font-normal text-gray-500 ml-1 mb-1">
            {plan.billing}
          </span>
        </p>
        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          {plan.description}
        </p>
      </div>

      <ul className="text-left space-y-4 flex-grow text-gray-700 text-[15px] leading-relaxed">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-center gap-3">
            <CheckCircle className={`w-5 h-5 flex-shrink-0 ${accentText}`} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        className={`mt-10 w-full py-3 rounded-xl text-white font-medium uppercase tracking-wider shadow-lg transition-all flex items-center justify-center
                    ${isHighlight
                        ? `${accentBg} shadow-teal-500/40`
                        : `${accentBg} shadow-${plan.accentColor}-500/40`
                    }`}
      >
        {isHighlight ? "Start Free Trial" : "Choose Plan"}
        <ChevronRight className="w-5 h-5 ml-2" />
      </button>
    </motion.div>
  );
};

const PricingPlans = () => {
  return (
    <section className="py-20 md:py-32 bg-gray-50 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <p className="text-sm font-medium tracking-wider text-teal-600 uppercase mb-2">
          Simple & Transparent Pricing
        </p>
        <h2 className="text-5xl font-semibold text-gray-900 mb-6 leading-tight">
          Choose the Plan That Grows With You
        </h2>
        <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto leading-relaxed font-light">
          SpacesWala helps you showcase, manage, and grow your property business with flexible plans designed for every scale — from solo owners to enterprise developers.
        </p>

        <div className="grid md:grid-cols-3 gap-10 items-center">
          {plans.map((plan, idx) => (
            <PricingCard key={idx} plan={plan} isHighlight={plan.highlight} />
          ))}
        </div>

        <div className="mt-20 border-t border-gray-200 pt-10">
          <p className="text-base text-gray-600 font-light">
            Need a customized solution?{" "}
            <a
              href="#contact"
              className="text-teal-600 font-medium hover:text-teal-700 transition-colors inline-flex items-center"
            >
              Talk to our Enterprise Team
              <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;
