// src/pages/PrivacyPolicy.jsx
import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen text-gray-800">
      {/* 🔹 Enhanced Hero Section */}
      <section
        className="relative bg-cover bg-center h-[70vh] flex flex-col items-center justify-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 100, 0.5)), url('https://images.unsplash.com/photo-1558002038-10559076df78?auto=format&fit=crop&w=2000&q=80')",
        }}
      >
        {/* Enhanced Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl">
          {/* <div className="mb-6">
            <span className="text-blue-300 font-semibold tracking-wider text-lg">
              TRANSPARENCY & TRUST
            </span>
          </div> */}
          
          <h1 className="text-5xl ms:text-7xl font-semibold mb-6 tracking-tight text-white drop-shadow-2xl">
            Privacy <span className="text-blue-300">Policy</span>
          </h1>
          
          <div className="w-24 h-1 bg-blue-400 mx-auto mb-6 rounded-full"></div>
          
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-blue-100 leading-relaxed font-light">
            Your privacy is our priority. Learn how we protect your data and ensure 
            secure, transparent real estate experiences.
          </p>
          
          {/* Scroll Indicator */}
          {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-blue-300 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-blue-300 rounded-full mt-2"></div>
            </div>
          </div> */}
        </div>
      </section>

      {/* 🔹 Enhanced Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-16 leading-relaxed">
        {/* Introduction */}
        <section className="mb-12 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100">
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">
          SpacesWala Privacy Policy
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              At SpacesWala, we believe in complete transparency about how we collect, 
              use, and protect your personal information. This policy outlines our 
              commitment to your privacy and data security.
            </p>
           
          </div>
        </section>

        {/* Policy Sections */}
        <div className="grid gap-8">
          {/* 1️⃣ Definitions of Terms */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-blue-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-blue-100 text-blue-800 rounded-lg p-3 mr-4">
                
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Definitions of Terms</h2>
            </div>
            <p className="text-gray-700 pl-16">
              In this Privacy Policy, "you" or "user" refers to any individual who
              interacts with our website or services. "We", "us", "our" or
              "SpacesWala" refers to SpacesWala Real Estate Pvt. Ltd. "Services"
              include property listings, inquiries, transactions, and all
              associated online and offline support features provided by
              SpacesWala.
            </p>
          </section>

          {/* 2️⃣ Information We Collect */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-green-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-green-100 text-green-800 rounded-lg p-3 mr-4">
               
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Information We Collect</h2>
            </div>
            <p className="text-gray-700 mb-4 pl-16">
              We collect information directly from you and indirectly through your
              interaction with our website and services. The types of data include:
            </p>
            <ul className="list-disc pl-20 text-gray-700 space-y-2">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Personal details like your name, contact number, and email.
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Property preferences, transaction history, and inquiries.
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Location information, device data, and browsing behavior.
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Uploaded documents such as ID proofs or address verification.
              </li>
            </ul>
          </section>

          {/* 3️⃣ Normal Information Usage */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-purple-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-purple-100 text-purple-800 rounded-lg p-3 mr-4">
               
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Normal Information Usage About You
              </h2>
            </div>
            <p className="text-gray-700 pl-16">
              The data we collect helps us provide better property recommendations,
              maintain communication, process bookings, and improve your browsing
              experience. We may use anonymized data to analyze trends,
              performance, and marketing efficiency but will never disclose
              personally identifiable details without consent.
            </p>
          </section>

          {/* 4️⃣ Information Sharing Policy */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-red-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-red-100 text-red-800 rounded-lg p-3 mr-4">
               
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Our Information Sharing Policy</h2>
            </div>
            <p className="text-gray-700 pl-16">
              We do not sell, rent, or trade your personal data. Information may
              only be shared with trusted service partners, payment processors,
              property developers, or legal authorities — strictly for legitimate
              business or compliance reasons. All third parties are bound by
              confidentiality agreements to ensure your data's safety.
            </p>
          </section>

          {/* 5️⃣ Your Privacy Rights */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-yellow-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-yellow-100 text-yellow-800 rounded-lg p-3 mr-4">
               
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Your Privacy Rights</h2>
            </div>
            <p className="text-gray-700 mb-4 pl-16">You have full control over your personal data. You may:</p>
            <ul className="list-disc pl-20 text-gray-700 space-y-2 mb-4">
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                Request access to or correction of your personal information.
              </li>
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                Withdraw consent for marketing communications.
              </li>
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                Request deletion of your stored data, where legally possible.
              </li>
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                Object to processing or restrict certain data uses.
              </li>
            </ul>
            <p className="text-gray-700 pl-16">
              To exercise these rights, please contact our support team at{" "}
              {/* <a href="mailto:privacy@spaceswala.com" className="text-blue-600 hover:text-blue-800 font-medium underline">
                privacy@spaceswala.com
              </a> */}
              .
            </p>
          </section>

          {/* Continue with remaining sections in similar enhanced format... */}

          {/* 6️⃣ Authenticity Responsibility */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-indigo-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-indigo-100 text-indigo-800 rounded-lg p-3 mr-4">
                
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Authenticity Responsibility</h2>
            </div>
            <p className="text-gray-700 pl-16">
              You are responsible for ensuring that the information you provide to
              SpacesWala is accurate, truthful, and up to date. Misrepresentation
              of identity or property details may result in suspension or legal
              action in accordance with applicable laws.
            </p>
          </section>

          {/* 7️⃣ Cookies & AI Ethics */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-pink-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-pink-100 text-pink-800 rounded-lg p-3 mr-4">
               
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Cookies, AI Ethics and Other Technologies</h2>
            </div>
            <p className="text-gray-700 pl-16">
              We use cookies and analytics technologies to personalize your
              experience and optimize our platform. Additionally, SpacesWala may
              deploy AI tools to recommend properties based on your browsing
              behavior — always adhering to transparency, fairness, and ethical
              AI practices. You can disable cookies anytime through browser
              settings, but some website functions may not operate properly.
            </p>
          </section>

          {/* 12️⃣ Addressing of Grievances - Highlighted */}
          <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border border-blue-200">
            <div className="flex items-start mb-6">
              <div className="bg-blue-500 text-white rounded-lg p-3 mr-4">
              
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Addressing of Grievances</h2>
            </div>
            <div className="pl-16">
              <p className="text-gray-700 mb-4">
                Any complaint or grievance relating to the processing of
                information should be sent in writing to U Tech.
              </p>
              <div className="bg-white rounded-lg p-6 shadow-inner">
                <div className="flex items-center mb-3">
                  <span className="text-blue-500 mr-3">📧</span>
                  <span className="font-semibold">Email:</span>
                  <a
                    href="mailto:enquiry@usystem.software"
                    className="text-blue-600 hover:text-blue-800 font-medium underline ml-2"
                  >
                  spaceswala@gmail.com
                  </a>
                </div>
                <div className="flex items-center">
                  
                  <span className="font-semibold">Address:</span>
                  <span className="text-gray-700 ml-2">
                   Sai Plaza, Telco Road, Pimpri, Pune, Maharashtra 411018
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* 13️⃣ Policy Changes */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-gray-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-gray-100 text-gray-800 rounded-lg p-3 mr-4">
               
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Policy Changes</h2>
            </div>
            <p className="text-gray-700 pl-16">
              SpacesWala reserves the right to modify or update this Privacy
              Policy at any time. Updates will be reflected on this page with a
              revised "Last Updated" date. Significant changes will be
              communicated to users through email or website notifications.
            </p>
          </section>
        </div>

        
      </main>
    </div>
  );
};

export default PrivacyPolicy;