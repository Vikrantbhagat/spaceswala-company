import React, { useState } from "react";
import { CheckCircle, Briefcase, Users, Zap, Building2, TrendingUp, DollarSign, Calendar, Coffee, ParkingSquare } from 'lucide-react';

// SpacesWala - Pricing & Plans Page with Hero Background
// Requires Tailwind CSS

export default function App() {
  const [billing, setBilling] = useState("monthly");

  const plans = [
    {
      id: "starter",
      icon: Briefcase,
      name: "Starter",
      priceMonth: 4999,
      priceYear: 4999 * 10,
      tag: "Best for freelancers & individuals",
      features: [
        "Dedicated desk (shared zone)",
        "Unlimited high-speed Wi-Fi",
        "Fixed secure locker",
        "Access: Mon–Fri 08:00–20:00",
      ],
      isRecommended: false,
    },
    {
      id: "team",
      icon: Users,
      name: "Team",
      priceMonth: 17999,
      priceYear: 17999 * 10,
      tag: "Perfect for small teams (2–5)",
      features: [
        "Semi-private collaborative zone",
        "8 hrs meeting room / month",
        "Premium desks & printing allowance",
        "Flexible scaling and add-ons",
      ],
      isRecommended: true,
    },
    {
      id: "business",
      icon: Building2,
      name: "Business",
      priceMonth: 49999,
      priceYear: 49999 * 10,
      tag: "Ideal for growing teams (6–20)",
      features: [
        "Fully private, lockable office",
        "Unlimited dedicated meeting hours",
        "Branding board & professional mail handling",
        "24/7 building access",
      ],
      isRecommended: false,
    },
    {
      id: "enterprise",
      icon: Zap,
      name: "Enterprise",
      priceMonth: null,
      priceYear: null,
      tag: "Custom for large organizations",
      features: [
        "Custom layout & personalized pricing",
        "On-site dedicated support staff",
        "Dedicated account management",
        "Global access to all SpacesWala locations",
      ],
      isRecommended: false,
    },
  ];

  const addons = [
    { id: "meeting_extra", icon: Calendar, label: "Extra Meeting Room Hrs", price: 500 },
    { id: "virtual_office", icon: TrendingUp, label: "Virtual Office & Phone", price: 1999 },
    { id: "event_space", icon: Coffee, label: "Premium Coffee Service", price: 999 },
    { id: "parking", icon: ParkingSquare, label: "Dedicated Parking Slot", price: 2499 },
  ];

  const format = (n) => {
    if (n === null || n === undefined) return "Contact us";
    // Indian Rupee formatting (lakhs/thousands)
    return `₹${n.toLocaleString("en-IN")}`;
  };

  const PlanCard = ({ plan, billing }) => {
    const IconComponent = plan.icon;
    const price = billing === "monthly" ? plan.priceMonth : plan.priceYear;
    const term = plan.priceMonth ? (billing === "monthly" ? "/month" : "/year") : "";
    const isRecommended = plan.isRecommended;

    return (
      <div
        // Added smooth hover transition for a lift effect: hover:translate-y-[-4px]
        className={`bg-white border-2 rounded-2xl p-7 flex flex-col transition-all duration-300 transform shadow-md hover:translate-y-[-4px]
          ${isRecommended
            ? "border-indigo-600 shadow-xl scale-[1.02] hover:shadow-2xl hover:scale-105"
            : "border-gray-100 hover:shadow-lg hover:scale-[1.02]"
          }
        `}
      >
        {isRecommended && (
          <div className="absolute top-0 right-0 -mt-3 -mr-3 px-3 py-1 bg-indigo-600 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg">
            Recommended
          </div>
        )}

        <div className="flex items-center space-x-3 mb-4">
          <div className={`p-2 rounded-full ${isRecommended ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-700'}`}>
            <IconComponent className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
            <p className="mt-1 text-sm text-gray-500">{plan.tag}</p>
          </div>
        </div>

        <div className="my-6">
          <div className="text-4xl font-extrabold text-gray-900 leading-none">
            {format(price)}
          </div>
          <div className="text-lg text-gray-500">{term}</div>
        </div>

        <ul className="mt-4 space-y-4 flex-1">
          {plan.features.map((f, i) => (
            <li key={i} className="text-sm text-gray-700 flex items-start">
              <CheckCircle className="h-5 w-5 flex-shrink-0 mr-3 text-indigo-500" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <button
            className={`w-full inline-flex items-center justify-center px-6 py-3 text-base font-semibold rounded-xl shadow-lg transition-colors duration-200 transform
              ${plan.priceMonth
                ? "text-white bg-indigo-600 hover:bg-indigo-700"
                : "text-indigo-700 bg-indigo-100 border border-indigo-200 hover:bg-indigo-200"
              }`}
          >
            {plan.priceMonth ? "Get Started Today" : "Schedule a Call"}
          </button>
        </div>
      </div>
    );
  };

  const AddOnCard = ({ addon }) => {
    const IconComponent = addon.icon;
    return (
      <div 
        // Enhanced styling for add-on cards
        className="bg-white border-2 border-indigo-200 rounded-xl p-5 shadow-sm hover:shadow-lg transition duration-200 transform hover:scale-102 flex flex-col"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <IconComponent className="h-6 w-6 text-indigo-600 flex-shrink-0" /> {/* Icon color adjusted */}
            <div>
              <h4 className="text-md font-bold text-gray-900"> {/* Label bolded */}
                {addon.label}
              </h4>
              <p className="mt-1 text-sm text-gray-700"> {/* Price text darker */}
                {format(addon.price)} / month
              </p>
            </div>
          </div>
          <button className="px-3 py-1 text-sm rounded-lg border border-indigo-300 bg-indigo-100 text-indigo-700 font-medium hover:bg-indigo-200 transition">
            + Add
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* 🌟 Hero Section with Dramatic Background and Animation */}
      <section
        className="relative h-[65vh] flex items-center justify-center text-center text-white overflow-hidden rounded-b-2xl shadow-xl"
        style={{
          // Updated background image to a high-quality co-working space photo
          backgroundImage:
            "url('https://images.unsplash.com/photo-1596701082539-fd0901e141a0?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Gradient Overlay for Mood & Contrast */}
        <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-[2px]"></div>

        {/* Hero Content with subtle animation */}
        <div className="relative z-10 max-w-4xl px-4 animate-in fade-in slide-in-from-top-4 duration-1000">
          <h1 className="text-5xl md:text-4xl font-semibold mb-4 drop-shadow-lg tracking-tight">
            Find Your Next Great Workspace.
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 leading-relaxed font-light mt-4 animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-300">
            Flexible plans built for the future of work. No long-term commitments, just space to grow.
          </p>
        </div>
      </section>

      {/* 💰 Pricing Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        {/* Billing Toggle (now acting as the main header) */}
        <div className="text-center mb-20">
          
          {/* Billing toggle */}
          <div className="flex items-center justify-center">
            <div className="relative inline-flex items-center bg-white rounded-xl p-1 shadow-lg border border-gray-200">
              <button
                onClick={() => setBilling("monthly")}
                className={`px-5 py-2 rounded-lg text-base font-semibold transition-all duration-300 ease-in-out ${
                  billing === "monthly"
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setBilling("yearly")}
                className={`px-5 py-2 rounded-lg text-base font-semibold transition-all duration-300 ease-in-out ${
                  billing === "yearly"
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                Yearly Billing (Save 16%)
              </button>
            </div>
          </div>
        </div>

        {/* Plan Cards Grid - Updated back to lg:grid-cols-4 */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-20">
          {plans.map((p, index) => (
            <PlanCard key={p.id} plan={p} billing={billing} />
          ))}
        </div>

        {/* 🛠 Add-ons Section - Enhanced background and card styles */}
        <div className="mb-12 py-12 px-6 rounded-2xl bg-indigo-50 shadow-inner"> {/* Section background changed */}
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900">
              Enhance Your Workspace
            </h3>
            <p className="text-lg text-gray-700 mt-2">
              Optional services to customize your perfect professional environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"> {/* Gap increased */}
            {addons.map((a) => (
              <AddOnCard key={a.id} addon={a} />
            ))}
          </div>
        </div>

        {/* 🚀 CTA Section */}
        <div className="bg-white border-2 border-indigo-100 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between shadow-lg">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              Ready to claim your space?
            </h3>
            <p className="mt-1 text-md text-gray-600">
              Instant activation and seamless onboarding for all monthly/yearly plans.
            </p>
          </div>

          <div className="mt-6 md:mt-0 md:ml-6">
            <button className="inline-flex items-center px-8 py-4 rounded-xl bg-indigo-600 text-white text-lg font-semibold shadow-xl hover:bg-indigo-700 transition duration-300 transform hover:scale-105">
              Apply and Book a Tour <Zap className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>

        <p className="mt-10 text-xs text-gray-500 text-center">
          *All prices are exclusive of applicable taxes (GST). All plans are subject to availability and SpacesWala's standard terms of service.
        </p>
      </div>
    </div>
  );
}