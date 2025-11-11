import React, { useState } from "react";
import { CheckCircle, Briefcase, Users, Zap, Building2, TrendingUp, DollarSign, Calendar, Coffee, ParkingSquare, Star, MapPin, Clock, Wifi, Shield } from 'lucide-react';

export default function App() {
  const [billing, setBilling] = useState("monthly");
  const [selectedAddons, setSelectedAddons] = useState(new Set());

  const toggleAddon = (addonId) => {
    const newSelected = new Set(selectedAddons);
    if (newSelected.has(addonId)) {
      newSelected.delete(addonId);
    } else {
      newSelected.add(addonId);
    }
    setSelectedAddons(newSelected);
  };

  const plans = [
    {
      id: "starter",
      icon: Briefcase,
      name: "Starter",
      priceMonth: 4999,
      priceYear: 41999,
      tag: "Best for freelancers & individuals",
      features: [
        "Dedicated desk (shared zone)",
        "Unlimited high-speed Wi-Fi",
        "Fixed secure locker",
        "Access: Mon–Fri 08:00–20:00",
        "Complimentary coffee & tea",
        "Printing credits: 50 pages/month"
      ],
      isRecommended: false,
      popular: false
    },
    {
      id: "team",
      icon: Users,
      name: "Team",
      priceMonth: 17999,
      priceYear: 151999,
      tag: "Perfect for small teams (2–5)",
      features: [
        "Semi-private collaborative zone",
        "8 hrs meeting room / month",
        "Premium desks & printing allowance",
        "Flexible scaling and add-ons",
        "24/7 building access",
        "Dedicated community manager"
      ],
      isRecommended: true,
      popular: true
    },
    {
      id: "business",
      icon: Building2,
      name: "Business",
      priceMonth: 49999,
      priceYear: 419999,
      tag: "Ideal for growing teams (6–20)",
      features: [
        "Fully private, lockable office",
        "Unlimited dedicated meeting hours",
        "Branding board & professional mail handling",
        "24/7 building access",
        "VIP event invitations",
        "Custom furniture options"
      ],
      isRecommended: false,
      popular: false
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
        "Premium IT infrastructure",
        "White-glove onboarding"
      ],
      isRecommended: false,
      popular: false
    },
  ];

  const addons = [
    { id: "meeting_extra", icon: Calendar, label: "Extra Meeting Room Hrs", price: 500, description: "Additional meeting room hours beyond your plan limit" },
    { id: "virtual_office", icon: TrendingUp, label: "Virtual Office & Phone", price: 1999, description: "Professional business address and phone handling" },
    { id: "premium_coffee", icon: Coffee, label: "Premium Coffee Service", price: 999, description: "Artisanal coffee and specialty beverages" },
    { id: "parking", icon: ParkingSquare, label: "Dedicated Parking Slot", price: 2499, description: "Reserved parking space with easy access" },
    { id: "it_support", icon: Shield, label: "Premium IT Support", price: 3499, description: "Dedicated technical support and IT services" },
    { id: "event_space", icon: Users, label: "Event Space Access", price: 8999, description: "Access to premium event and conference spaces" },
  ];

  const features = [
    { icon: Wifi, text: "High-speed fiber internet" },
    { icon: Shield, text: "24/7 security & CCTV" },
    { icon: Coffee, text: "Complimentary beverages" },
    { icon: MapPin, text: "Prime locations" },
    { icon: Clock, text: "Flexible access hours" },
    { icon: Users, text: "Vibrant community" }
  ];

  const format = (n) => {
    if (n === null || n === undefined) return "Contact us";
    return `₹${n.toLocaleString("en-IN")}`;
  };

  const calculateTotal = () => {
    let total = 0;
    const selectedPlan = plans.find(plan => plan.isRecommended);
    if (selectedPlan) {
      total += billing === "monthly" ? selectedPlan.priceMonth : selectedPlan.priceYear;
    }
    selectedAddons.forEach(addonId => {
      const addon = addons.find(a => a.id === addonId);
      if (addon) {
        total += addon.price * (billing === "yearly" ? 12 : 1);
      }
    });
    return total;
  };

  const PlanCard = ({ plan, billing }) => {
    const IconComponent = plan.icon;
    const price = billing === "monthly" ? plan.priceMonth : plan.priceYear;
    const term = plan.priceMonth ? (billing === "monthly" ? "/month" : "/year") : "";
    const isRecommended = plan.isRecommended;

    return (
      <div
        className={`relative bg-white border-2 rounded-2xl p-7 flex flex-col transition-all duration-300 transform shadow-lg hover:shadow-2xl
          ${isRecommended
            ? "border-indigo-600 shadow-xl scale-[1.02] hover:scale-105 ring-2 ring-indigo-200"
            : "border-gray-200 hover:scale-[1.02]"
          }
        `}
      >
        {plan.popular && (
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
              <Star className="h-3 w-3 fill-current" />
              MOST POPULAR
            </div>
          </div>
        )}

        {isRecommended && (
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg">
              RECOMMENDED
            </div>
          </div>
        )}

        <div className="flex items-center space-x-3 mb-4">
          <div className={`p-3 rounded-xl ${isRecommended ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-700'}`}>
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
          {billing === "yearly" && plan.priceMonth && (
            <div className="text-sm text-green-600 font-medium mt-1">
              Save ₹{(plan.priceMonth * 12 - plan.priceYear).toLocaleString("en-IN")} yearly
            </div>
          )}
        </div>

        <ul className="mt-4 space-y-3 flex-1">
          {plan.features.map((f, i) => (
            <li key={i} className="text-sm text-gray-700 flex items-start">
              <CheckCircle className="h-5 w-5 flex-shrink-0 mr-3 text-green-500" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <button
            className={`w-full inline-flex items-center justify-center px-6 py-3 text-base font-semibold rounded-xl shadow-lg transition-all duration-200 transform hover:scale-105
              ${plan.priceMonth
                ? "text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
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
    const isSelected = selectedAddons.has(addon.id);
    
    return (
      <div 
        className={`border-2 rounded-xl p-5 shadow-sm transition-all duration-200 transform hover:scale-102 flex flex-col cursor-pointer
          ${isSelected 
            ? 'border-indigo-500 bg-indigo-50 shadow-md ring-2 ring-indigo-200' 
            : 'border-gray-200 bg-white hover:shadow-lg'
          }`}
        onClick={() => toggleAddon(addon.id)}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <div className={`p-2 rounded-lg ${isSelected ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-600'}`}>
              <IconComponent className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h4 className="text-md font-bold text-gray-900">
                {addon.label}
              </h4>
              <p className="text-sm text-gray-600 mt-1">
                {addon.description}
              </p>
              <p className="text-lg font-semibold text-indigo-700 mt-2">
                {format(addon.price)} / month
              </p>
            </div>
          </div>
          <button 
            className={`px-4 py-2 text-sm rounded-lg border font-medium transition-colors
              ${isSelected
                ? 'bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700'
                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
              }`}
          >
            {isSelected ? 'Added' : '+ Add'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 font-sans">
      {/* 🌟 Enhanced Hero Section */}
      <section
        className="relative h-[70vh] flex items-center justify-center text-center text-white overflow-hidden rounded-b-3xl shadow-2xl"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2969&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 to-purple-900/60 backdrop-blur-[1px]"></div>

        <div className="relative z-10 max-w-5xl px-4 animate-in fade-in slide-in-from-top-4 duration-1000">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
            <Star className="h-4 w-4 text-yellow-300 fill-current" />
            <span className="text-sm font-medium">Trusted by 500+ companies</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-2xl tracking-tight bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
            Elevate Your Work Experience
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 leading-relaxed font-light mb-8 animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-300">
            Premium workspaces designed for productivity, collaboration, and growth
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <button className="px-8 py-4 bg-white text-indigo-700 rounded-xl font-semibold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 hover:bg-gray-50">
              Book a Tour Today
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold text-lg backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
              View Virtual Tour
            </button>
          </div>
        </div>
      </section>

      {/* ✨ Features Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our spaces come equipped with premium amenities and services to support your business growth
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="bg-indigo-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-200 transition-colors duration-300">
                    <IconComponent className="h-8 w-8 text-indigo-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-700">{feature.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 💰 Pricing Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-20">
        {/* Billing Toggle */}
        <div className="text-center mb-16">
          <div className="inline-flex flex-col items-center gap-8 bg-white rounded-2xl p-8 shadow-2xl border border-gray-100">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-3">
                Flexible Plans for Every Team
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl">
                Choose the perfect workspace solution with transparent pricing and no hidden fees
              </p>
            </div>
            
            <div className="flex items-center justify-center">
              <div className="relative inline-flex items-center bg-gray-100 rounded-xl p-1 shadow-inner border border-gray-200">
                <button
                  onClick={() => setBilling("monthly")}
                  className={`px-6 py-3 rounded-lg text-base font-semibold transition-all duration-300 ease-in-out ${
                    billing === "monthly"
                      ? "bg-white text-gray-900 shadow-md border border-gray-200"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  Monthly Billing
                </button>
                <button
                  onClick={() => setBilling("yearly")}
                  className={`px-6 py-3 rounded-lg text-base font-semibold transition-all duration-300 ease-in-out ${
                    billing === "yearly"
                      ? "bg-white text-gray-900 shadow-md border border-gray-200"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  Yearly Billing (Save 16%)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Plan Cards Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-20">
          {plans.map((p) => (
            <PlanCard key={p.id} plan={p} billing={billing} />
          ))}
        </div>

        {/* 🛠 Enhanced Add-ons Section */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-white mb-3">
                Customize Your Workspace
              </h3>
              <p className="text-lg text-indigo-100">
                Add premium services to enhance your productivity and comfort
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {addons.map((a) => (
                <AddOnCard key={a.id} addon={a} />
              ))}
            </div>

            {/* Total Calculation */}
            {selectedAddons.size > 0 && (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="flex justify-between items-center text-white">
                  <div>
                    <h4 className="text-lg font-semibold">Your Custom Package</h4>
                    <p className="text-indigo-100 text-sm">
                      {selectedAddons.size} add-on{selectedAddons.size > 1 ? 's' : ''} selected
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{format(calculateTotal())}</div>
                    <div className="text-indigo-100 text-sm">
                      {billing === 'monthly' ? 'per month' : 'per year'}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 🚀 Enhanced CTA Section */}
        <div className="bg-gradient-to-r from-gray-900 to-indigo-900 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between shadow-2xl mb-12 text-white">
          <div className="mb-6 md:mb-0 md:mr-6">
            <h3 className="text-3xl font-bold mb-3">
              Ready to Transform Your Workspace?
            </h3>
            <p className="text-lg text-gray-300">
              Schedule a personalized tour and experience our premium spaces firsthand
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Book a Tour
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300 flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Schedule Call
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 pb-8">
          *All prices are exclusive of applicable taxes (GST). Plans subject to availability and SpacesWala's terms of service.
          **16% savings calculated on yearly plans compared to monthly billing.
        </p>
      </div>
    </div>
  );
}