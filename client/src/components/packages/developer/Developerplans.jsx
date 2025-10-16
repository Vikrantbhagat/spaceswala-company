import React from "react";
import { CheckCircle, Star, Crown, Building2, Users, Globe } from "lucide-react";

// Plan data
const plans = [
  {
    title: "Starter",
    price: "Free",
    highlight: "For new developers exploring Spaceswala",
    features: [
      "List up to 3 projects",
      "Basic property visibility",
      "Access to verified broker network",
      "Email support",
    ],
    icon: <Building2 className="w-10 h-10 text-blue-600" />,
    bg: "bg-blue-50",
  },
  {
    title: "Premium",
    price: "₹2,999/month",
    highlight: "Boost your project’s visibility & reach buyers faster",
    features: [
      "Unlimited project listings",
      "Featured on homepage & search results",
      "Priority broker connections",
      "Dedicated lead dashboard",
      "Phone + Email support",
    ],
    icon: <Star className="w-10 h-10 text-yellow-500" />,
    bg: "bg-yellow-50",
  },
  {
    title: "Elite",
    price: "₹6,999/month",
    highlight: "Expand your presence with targeted promotions",
    features: [
      "Unlimited listings with priority placement",
      "Exclusive promotion through verified brokers",
      "Hot verified buyer leads",
      "Performance & analytics reports",
      "Dedicated relationship manager",
    ],
    icon: <Crown className="w-10 h-10 text-purple-600" />,
    bg: "bg-purple-50",
  },
  {
    title: "Enterprise",
    price: "Custom Pricing",
    highlight: "For large developers and enterprise partnerships",
    features: [
      "Bulk project onboarding via API integration",
      "Advanced lead & broker analytics",
      "Custom marketing campaigns",
      "Broker coordination + site visit management",
      "24/7 premium support",
    ],
    icon: <Globe className="w-10 h-10 text-teal-600" />,
    bg: "bg-teal-50",
  },
];

const DeveloperPlans = () => {
  return (
    <section className="bg-gray-50 py-20">
      {/* Header Section */}
      <div className="max-w-6xl mx-auto text-center px-6 mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Developer Partnership Plans
        </h2>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
          Showcase your projects to thousands of buyers. Connect with verified brokers, receive
          quality leads, and boost your brand presence with Spaceswala’s premium developer
          partnership programs.
        </p>
      </div>

      {/* Why Choose Spaceswala */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mb-20 px-6">
        {[
          {
            title: "Broker Collaboration",
            desc: "Partner with verified brokers who actively promote your listings and bring serious buyers.",
            icon: <Users className="w-10 h-10 text-indigo-600" />,
          },
          {
            title: "Guaranteed Visibility",
            desc: "Get highlighted across Spaceswala’s high-traffic property pages and partner networks.",
            icon: <Star className="w-10 h-10 text-yellow-500" />,
          },
          {
            title: "End-to-End Support",
            desc: "From lead generation to site visits — we handle it all through our managed broker network.",
            icon: <Building2 className="w-10 h-10 text-green-600" />,
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
          >
            <div className="flex justify-center mb-5">{item.icon}</div>
            <h4 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h4>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Pricing Plans */}
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6 mb-20">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`rounded-3xl p-8 shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2 border ${plan.bg} border-gray-200`}
          >
            <div className="flex justify-center mb-6">{plan.icon}</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.title}</h3>
            <p className="text-gray-600 text-sm mb-4">{plan.highlight}</p>
            <p className="text-3xl font-extrabold text-indigo-600 mb-6">{plan.price}</p>
            <ul className="space-y-3 text-gray-700 text-sm mb-6">
              {plan.features.map((f, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" /> {f}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition">
              Get Started
            </button>
          </div>
        ))}
      </div>

      {/* Final CTA Section */}
      <div className="max-w-6xl mx-auto bg-indigo-600 text-white rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
        <div>
          <h3 className="text-3xl font-bold mb-2">Partner with Spaceswala Today</h3>
          <p className="text-sm opacity-90">
            Empower your real estate business with verified brokers, marketing insights, and digital
            promotions. Let Spaceswala help you sell smarter and faster.
          </p>
        </div>
        <button className="bg-white text-indigo-600 font-semibold px-8 py-3 rounded-2xl shadow hover:bg-gray-100 transition">
          Contact Sales
        </button>
      </div>
    </section>
  );
};

export default DeveloperPlans;
