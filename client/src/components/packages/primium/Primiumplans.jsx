import React, { useState } from "react";
import { Check, X } from "lucide-react";

// Plans Data
const plansData = [
  { name: "Sachet", contacts: 5, price: 659, originalPrice: 1198, badge: "", isFeatured: false, discount: "10%" },
  { name: "Connect", contacts: 15, price: 1209, originalPrice: 2198, badge: "", isFeatured: false, discount: "30%" },
  { name: "Connect+", contacts: 25, price: 1539, originalPrice: 2798, badge: "Most Popular", isFeatured: true, discount: "45%" },
  { name: "Relax", contacts: 50, price: 2309, originalPrice: 4198, badge: "", isFeatured: false, discount: "" },
];

// Features Data
const features = [
  { label: "Zero Brokerage owners contacts", key: "contacts", isValue: true },
  { label: "Priority Customer support", key: "prioritySupport", sachet: false, connect: true, connectPlus: true, relax: true, icon: "headphones" },
  { label: "Instant alerts on new properties", key: "instantAlerts", sachet: false, connect: true, connectPlus: true, relax: true, icon: "bell" },
  { label: "Dedicated relationship manager", key: "dedicatedManager", sachet: false, connect: false, connectPlus: false, relax: true, icon: "users" },
];

// Testimonials Data
const testimonials = [
  { name: "Ravi P.", feedback: "Amazing platform! Found the perfect property in days." },
  { name: "Sneha K.", feedback: "Zero brokerage is a game changer for buyers." },
  { name: "Amit S.", feedback: "Customer support is very responsive and helpful." },
  { name: "Priya M.", feedback: "Loved the AI recommended properties, very accurate." },
];

// Feature Icon Component
const FeatureIcon = ({ icon }) => {
  const IconComponent = {
    "contacts": <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#e83e89]"><path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"></path><rect width="18" height="18" x="3" y="2" rx="2"></rect><circle cx="12" cy="7" r="4"></circle></svg>,
    "headphones": <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#e83e89]"><path d="M12 19h.01"></path><path d="M10.22 3.86L4.44 19h15.12L13.78 3.86C13.24 2.89 11.76 2.89 11.22 3.86z"></path></svg>,
    "bell": <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#e83e89]"><path d="M12 21a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2z"></path><path d="M18 10c0-3.31-2.69-6-6-6s-6 2.69-6 6v3.5a2.5 2.5 0 0 0 5 0V10"></path></svg>,
    "users": <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#e83e89]"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>,
  }[icon];
  return IconComponent;
};

// Check/X Status Component
const IncludedStatus = ({ included, isFeatured }) => {
  if (included) {
    return (
      <div className={`flex items-center justify-center p-1 rounded-full ${isFeatured ? 'bg-[#c70f69]' : 'bg-gray-700'}`}>
        <Check className="w-4 h-4 text-white font-bold" strokeWidth={3} />
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center">
      <X className="w-3 h-3 text-gray-400" strokeWidth={3} />
    </div>
  );
};

export default function PremiumPlans() {
  const [days, setDays] = useState(45);
  const [deadlineText, setDeadlineText] = useState("09 hrs : 31 mins : 19 secs");

  const BG_COLOR = "#350b4a";
  const ACCENT_COLOR = "#e83e89";

  return (
    <div className="min-h-screen flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: BG_COLOR }}>
      <div className="max-w-[1200px] mx-auto flex flex-col items-center">
        
        {/* Header Section */}
        <div className="w-full p-8 rounded-2xl relative" style={{ backgroundColor: '#2b083a' }}>
          {/* Top Right: Plan Validity Selector */}
          <div className="absolute top-4 right-4 flex space-x-2 p-1 rounded-full bg-gray-700">
            {[45, 90].map(d => (
              <button
                key={d}
                onClick={() => setDays(d)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${days === d ? 'bg-white text-gray-900 shadow-md' : 'text-gray-400 hover:text-white'}`}
              >{d} days</button>
            ))}
          </div>

          {/* Left Header Content */}
          <div className="flex items-start mb-6">
            <div className="p-2 mr-3 rounded-full" style={{ border: `1px solid ${ACCENT_COLOR}` }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke={ACCENT_COLOR} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
            </div>
            <div>
              <h2 className="text-xl font-bold mb-1 text-white">Hey there!</h2>
              <p className="text-sm text-gray-300">
                Get access to 64 Zero Brokerage owner properties in <span className="font-semibold">Ravet, Pune</span>
              </p>
            </div>
          </div>

          {/* Discount/Timer Bar */}
          <div className="flex items-center text-sm py-3 px-4 rounded-lg self-start" style={{ backgroundColor: '#1a0628' }}>
            <Check className="w-4 h-4 mr-2" style={{ color: ACCENT_COLOR }} />
            <span className="text-gray-300 mr-4">Hurry, Purchase a plan before your exclusive discount expires!</span>
            <span className="font-bold text-yellow-400">{deadlineText}</span>
          </div>

          {/* Discount Buttons Row */}
          <div className="mt-4 flex space-x-4 justify-center">
            {plansData.map((plan, index) => (
              <div key={index} className="text-center">
                {plan.discount && (
                  <button className={`px-4 py-1 rounded-full text-xs font-bold text-white transition hover:scale-[1.05]`} style={{ backgroundColor: ACCENT_COLOR }}>
                    {plan.discount} OFF
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Table Section */}
        <div className="mt-8 flex justify-center w-full">
          <div className="grid grid-cols-5 gap-0 rounded-xl overflow-hidden shadow-2xl">
            {/* Left Feature Column */}
            <div className="col-span-1 p-6" style={{ backgroundColor: '#2b083a' }}>
              <div className="h-[120px]"></div>
              {features.map((feature, index) => (
                <div key={index} className={`py-3 flex items-center border-t border-gray-700 ${index === 0 ? 'mt-4 border-none' : ''}`}>
                  <FeatureIcon icon={feature.icon} />
                  <span className="text-gray-300 ml-2 text-sm">{feature.label}</span>
                </div>
              ))}
              <button className="text-sm font-semibold mt-4" style={{ color: ACCENT_COLOR }}>See additional benefits &gt;</button>
              <div className="h-4"></div>
              <div className="mt-6 pt-4 border-t border-gray-700">
                  <button className="w-full py-2 rounded-md font-semibold text-white transition hover:brightness-110" style={{ backgroundColor: '#21072f' }}>Apply Coupon</button>
              </div>
            </div>

            {/* Plan Columns */}
            {plansData.map((plan, index) => {
              const planKey = plan.name.toLowerCase().replace('+', 'plus');
              return (
                <div key={index} className={`col-span-1 flex flex-col p-6 text-center transition duration-300 ${plan.isFeatured ? 'bg-[#3b0a4f] shadow-lg' : 'bg-[#21072f]'}`} style={{ borderRight: index < plansData.length - 1 ? '1px solid #4a1c5d' : 'none' }}>
                  {/* Plan Header */}
                  <div className="h-[120px] mb-4 flex flex-col items-center justify-center">
                    {plan.badge && <span className="bg-pink-600 text-xs font-bold px-3 py-1 rounded-full mb-2 text-white">{plan.badge}</span>}
                    {plan.name === 'Sachet' && <span className="absolute top-[-20px] px-3 py-1 rounded-full text-xs font-bold text-white bg-yellow-500">Instant Trial Plan</span>}
                    <h2 className="text-xl font-bold mb-2 text-white mt-1">{plan.name}</h2>
                    <div className="text-3xl font-extrabold text-white">{plan.contacts}</div>
                    <span className="text-gray-400 text-sm">contacts</span>
                  </div>

                  {/* Features */}
                  {features.map((feature, fIndex) => {
                    const isValue = feature.isValue;
                    const included = feature[planKey];
                    return (
                      <div key={fIndex} className="py-3 border-t border-gray-700 flex items-center justify-center">
                        {isValue ? <span className="text-lg font-bold text-white">{plan.contacts}</span> : <IncludedStatus included={included} isFeatured={plan.isFeatured} />}
                      </div>
                    );
                  })}

                  {/* Pricing & CTA */}
                  <div className="mt-auto pt-4 border-t border-gray-700">
                    <div className="text-2xl font-bold text-white">
                      ₹{plan.price}<span className="text-gray-400 text-sm line-through ml-2">₹{plan.originalPrice}</span>
                    </div>
                    <div className="text-gray-400 text-sm mt-1">+ 18% GST</div>
                    <button className={`mt-4 w-full py-2.5 rounded-md font-semibold text-white transition hover:brightness-110 ${plan.isFeatured ? 'bg-pink-600' : 'bg-gray-700'}`}>
                      Choose Plan
                    </button>
                    {plan.isFeatured && <button className="mt-2 w-full text-xs py-1 rounded-md text-white bg-yellow-600 hover:bg-yellow-700 transition">Get AI Recommended Properties at just ₹199</button>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scrollable Testimonials Section */}
        <div className="mt-12 w-full">
          <h2 className="text-white text-2xl font-bold mb-6 text-center">What Our Users Say</h2>
          <div className="flex space-x-4 overflow-x-auto pb-4 justify-center">
            {testimonials.map((t, index) => (
              <div key={index} className="flex-shrink-0 w-72 p-4 rounded-xl bg-[#2b083a] border border-gray-700 shadow-md">
                <p className="text-gray-300 text-sm mb-2">"{t.feedback}"</p>
                <p className="text-white font-semibold text-sm text-right">- {t.name}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
