import React, { useState } from 'react';

const SpacewalaPricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  
  const plans = [
    {
      name: "Starter",
      description: "Perfect for individual property listings",
      monthlyPrice: 49,
      yearlyPrice: 490,
      popular: false,
      features: [
        "1 Property Listing",
        "Basic Property Showcase",
        "30 Days Visibility",
        "Standard Support",
        "Basic Analytics"
      ],
      cta: "Get Started"
    },
    {
      name: "Professional",
      description: "Ideal for real estate agents",
      monthlyPrice: 99,
      yearlyPrice: 990,
      popular: true,
      features: [
        "5 Property Listings",
        "Professional Photography",
        "Featured Listings",
        "Priority Support",
        "Advanced Analytics",
        "Social Media Promotion",
        "Lead Management"
      ],
      cta: "Start Free Trial"
    },
    {
      name: "Enterprise",
      description: "For agencies and developers",
      monthlyPrice: 199,
      yearlyPrice: 1990,
      popular: false,
      features: [
        "Unlimited Property Listings",
        "Virtual Tours & 3D Walkthroughs",
        "Premium Featured Listings",
        "24/7 Dedicated Support",
        "Custom Analytics Dashboard",
        "Multi-channel Marketing",
        "API Access",
        "White-label Solutions"
      ],
      cta: "Contact Sales"
    }
  ];

  const faqs = [
    {
      question: "Can I change my plan later?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes will be prorated."
    },
    {
      question: "Is there a setup fee?",
      answer: "No, there are no setup fees for any of our plans. You only pay the monthly or yearly subscription."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and bank transfers for annual plans."
    },
    {
      question: "Do you offer discounts for annual billing?",
      answer: "Yes, our annual plans offer approximately 2 months free compared to monthly billing."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Simple, Transparent Pricing
        </h1>
        <p className="mt-4 text-xl text-gray-600">
          Choose the perfect plan for your real estate needs. All plans include a 14-day free trial.
        </p>
        
        {/* Billing Toggle */}
        <div className="mt-8 flex justify-center">
          <div className="relative bg-white rounded-lg p-1 flex border border-gray-200">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`relative py-2 px-6 rounded-md font-medium text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:z-10 ${
                billingCycle === 'monthly'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`relative py-2 px-6 rounded-md font-medium text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:z-10 ${
                billingCycle === 'yearly'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Yearly <span className="text-green-500 ml-1">Save 17%</span>
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="mt-16 max-w-7xl mx-auto grid gap-8 lg:grid-cols-3 lg:max-w-none">
        {plans.map((plan, index) => (
          <div 
            key={index} 
            className={`relative flex flex-col rounded-2xl border border-gray-200 bg-white p-8 shadow-sm ${
              plan.popular ? 'ring-2 ring-blue-500 transform scale-105' : ''
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-500 text-white px-4 py-1 text-sm font-medium rounded-full">
                  Most Popular
                </span>
              </div>
            )}
            
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
              <p className="mt-4 text-gray-500">{plan.description}</p>
              
              <div className="mt-8">
                <span className="text-4xl font-extrabold text-gray-900">
                  ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                </span>
                <span className="text-base font-medium text-gray-500">
                  {billingCycle === 'monthly' ? '/month' : '/year'}
                </span>
              </div>
              
              <ul className="mt-8 space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg 
                      className="h-6 w-6 flex-shrink-0 text-green-500" 
                      xmlns="http://www.w3.org/2000/svg" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="ml-3 text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <button
              className={`mt-8 block w-full py-3 px-6 border border-transparent rounded-md text-center font-medium ${
                plan.popular
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      {/* Trust Indicators */}
      <div className="mt-20 max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-center text-gray-900">
            Trusted by Real Estate Professionals
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">500+</div>
              <div className="mt-1 text-gray-600">Active Agents</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">10K+</div>
              <div className="mt-1 text-gray-600">Properties Listed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">98%</div>
              <div className="mt-1 text-gray-600">Customer Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">24/7</div>
              <div className="mt-1 text-gray-600">Dedicated Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mt-20 max-w-4xl mx-auto">
        <h2 className="text-3xl font-extrabold text-center text-gray-900">Frequently Asked Questions</h2>
        <div className="mt-12 space-y-8">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-medium text-gray-900">{faq.question}</h3>
              <p className="mt-2 text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-600">
            Still have questions? <a href="#" className="font-medium text-blue-600 hover:text-blue-500">Contact our team</a>
          </p>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="mt-20 bg-blue-700 rounded-2xl shadow-lg overflow-hidden">
        <div className="px-6 py-12 md:py-16 md:px-12 lg:py-20 lg:px-16 text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Ready to transform your real estate business?
          </h2>
          <p className="mt-4 text-lg text-blue-100">
            Join thousands of real estate professionals who trust Spacewala
          </p>
          <div className="mt-8">
            <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-white hover:bg-blue-50">
              Start Your Free Trial
            </button>
            <button className="ml-4 inline-flex items-center px-6 py-3 border border-white text-base font-medium rounded-md text-white hover:bg-blue-600">
              Schedule a Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpacewalaPricing;