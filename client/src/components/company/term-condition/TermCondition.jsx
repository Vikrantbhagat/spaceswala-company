// src/pages/TermsAndConditions.jsx
import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen text-gray-800">
      {/* 🔹 Hero Section */}
      <section
        className="relative bg-cover bg-center h-[70vh] flex flex-col items-center justify-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 100, 0.5)), url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=2000&q=80')",
        }}
      >
        {/* Enhanced Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="mb-6">
            {/* <span className="text-blue-300 font-semibold tracking-wider text-lg">
              LEGAL AGREEMENT
            </span> */}
          </div>
          
          <h1 className="text-5xl ms:text-7xl font-semibold mb-6 tracking-tight text-white drop-shadow-2xl">
            Terms & <span className="text-blue-300">Conditions</span>
          </h1>
          
          <div className="w-24 h-1 bg-blue-400 mx-auto mb-6 rounded-full"></div>
          
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-blue-100 leading-relaxed font-light">
            Please read these terms carefully before using our services. 
            By accessing SpacesWala, you agree to be bound by these terms.
          </p>
          
          {/* Scroll Indicator */}
          {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-blue-300 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-blue-300 rounded-full mt-2"></div>
            </div>
          </div> */}
        </div>
      </section>

      {/* 🔹 Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-16 leading-relaxed">
        {/* Introduction */}
        <section className="mb-12 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100">
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">
             Terms of Use
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These Terms and Conditions govern your use of SpacesWala's platform, services, 
              and all related interactions. By creating an account or using our services, 
              you acknowledge that you have read, understood, and agreed to these terms.
            </p>
            {/* <div className="mt-6 flex flex-wrap justify-center gap-4">
              <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                📋 Legal Agreement
              </span>
              <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                🔐 User Responsibilities
              </span>
              <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium">
                ⚖️ Rights & Obligations
              </span>
            </div> */}
          </div>
        </section>

        {/* Terms Sections */}
        <div className="grid gap-8">
          {/* 1️⃣ Acceptance of Terms */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-blue-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-blue-100 text-blue-800 rounded-lg p-3 mr-4">
               
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Acceptance of Terms</h2>
            </div>
            <p className="text-gray-700 pl-16">
              By accessing and using SpacesWala ("the Platform"), you accept and agree to be bound by 
              these Terms and Conditions. If you disagree with any part of these terms, you may not 
              access our services. These terms apply to all visitors, users, and others who access 
              or use the Service.
            </p>
          </section>

          {/* 2️⃣ Definitions */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-green-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-green-100 text-green-800 rounded-lg p-3 mr-4">
              
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Definitions</h2>
            </div>
            <ul className="list-none pl-16 text-gray-700 space-y-3">
              <li className="flex items-start">
                <span className="text-green-500 font-bold mr-3">•</span>
                <span><strong>"Platform"</strong> refers to SpacesWala website, mobile applications, and related services.</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 font-bold mr-3">•</span>
                <span><strong>"User"</strong> means any individual or entity accessing or using our services.</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 font-bold mr-3">•</span>
                <span><strong>"Content"</strong> includes property listings, images, descriptions, reviews, and any information posted on the Platform.</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 font-bold mr-3">•</span>
                <span><strong>"Services"</strong> encompass all features, tools, and resources provided by SpacesWala.</span>
              </li>
            </ul>
          </section>

          {/* 3️⃣ User Accounts */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-purple-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-purple-100 text-purple-800 rounded-lg p-3 mr-4">
              
              </div>
              <h2 className="text-2xl font-bold text-gray-900">User Accounts</h2>
            </div>
            <div className="pl-16 text-gray-700 space-y-4">
              <p><strong>Account Creation:</strong> To access certain features, you must create an account with accurate and complete information.</p>
              <p><strong>Security:</strong> You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.</p>
              <p><strong>Eligibility:</strong> You must be at least 18 years old to create an account and use our services.</p>
              <p><strong>Account Termination:</strong> We reserve the right to suspend or terminate accounts that violate these terms or engage in fraudulent activities.</p>
            </div>
          </section>

          {/* 4️⃣ Property Listings */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-red-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-red-100 text-red-800 rounded-lg p-3 mr-4">
               
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Property Listings</h2>
            </div>
            <div className="pl-16 text-gray-700 space-y-4">
              <p><strong>Accuracy:</strong> All property information, including prices, features, and availability, must be accurate and truthful.</p>
              <p><strong>Verification:</strong> While we strive for accuracy, SpacesWala does not guarantee the completeness or reliability of listings.</p>
              <p><strong>Media:</strong> Images and videos must accurately represent the property and not be misleading.</p>
              <p><strong>Updates:</strong> Users are responsible for keeping their listings current and removing sold or rented properties promptly.</p>
            </div>
          </section>

          {/* 5️⃣ Intellectual Property */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-yellow-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-yellow-100 text-yellow-800 rounded-lg p-3 mr-4">
              
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Intellectual Property</h2>
            </div>
            <div className="pl-16 text-gray-700 space-y-4">
              <p><strong>Ownership:</strong> All content on the Platform, including logos, text, graphics, and software, is owned by SpacesWala and protected by intellectual property laws.</p>
              <p><strong>License:</strong> Users grant SpacesWala a worldwide, non-exclusive license to use, display, and distribute content posted on the Platform.</p>
              <p><strong>Restrictions:</strong> You may not copy, modify, distribute, or use our content without explicit written permission.</p>
            </div>
          </section>

          {/* 6️⃣ Prohibited Activities */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-indigo-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-indigo-100 text-indigo-800 rounded-lg p-3 mr-4">
               
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Prohibited Activities</h2>
            </div>
            <div className="pl-16 text-gray-700">
              <p className="mb-4">Users are strictly prohibited from:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Posting false, misleading, or fraudulent information</li>
                <li>Harassing, threatening, or discriminating against other users</li>
                <li>Using the Platform for any illegal purposes</li>
                <li>Attempting to gain unauthorized access to other accounts</li>
                <li>Spamming or sending unsolicited communications</li>
                <li>Violating any applicable laws or regulations</li>
                <li>Infringing on intellectual property rights</li>
              </ul>
            </div>
          </section>

          {/* 7️⃣ Transactions and Payments */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-pink-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-pink-100 text-pink-800 rounded-lg p-3 mr-4">
               
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Transactions and Payments</h2>
            </div>
            <div className="pl-16 text-gray-700 space-y-4">
              <p><strong>Service Fees:</strong> Certain services may involve fees, which will be clearly disclosed before transaction completion.</p>
              <p><strong>Payment Processing:</strong> All payments are processed through secure third-party payment gateways.</p>
              <p><strong>Refunds:</strong> Refund policies are specific to each service and will be communicated at the time of purchase.</p>
              <p><strong>Taxes:</strong> Users are responsible for any taxes applicable to their transactions.</p>
            </div>
          </section>

          {/* 8️⃣ Limitation of Liability */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-orange-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-orange-100 text-orange-800 rounded-lg p-3 mr-4">
                
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Limitation of Liability</h2>
            </div>
            <div className="pl-16 text-gray-700 space-y-4">
              <p>SpacesWala provides the Platform on an "as-is" and "as-available" basis. To the fullest extent permitted by law, we are not liable for:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Any inaccuracies in property information</li>
                <li>Transactions between users facilitated through our Platform</li>
                <li>Damages resulting from service interruptions or technical issues</li>
                <li>Conduct of other users or third parties</li>
                <li>Indirect, incidental, or consequential damages</li>
              </ul>
            </div>
          </section>

          {/* 9️⃣ Privacy */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-teal-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-teal-100 text-teal-800 rounded-lg p-3 mr-4">
                
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Privacy</h2>
            </div>
            <div className="pl-16 text-gray-700 space-y-4">
              <p>Your privacy is important to us. Our <a href="/privacy-policy" className="text-blue-600 hover:text-blue-800 font-medium underline">Privacy Policy</a> explains how we collect, use, and protect your personal information. By using our services, you consent to our collection and use of data as described in the Privacy Policy.</p>
            </div>
          </section>

          {/* 🔟 Termination */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-gray-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-gray-100 text-gray-800 rounded-lg p-3 mr-4">
               
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Termination</h2>
            </div>
            <div className="pl-16 text-gray-700 space-y-4">
              <p>We may suspend or terminate your access to the Platform at our sole discretion, without notice, for conduct that we believe violates these Terms and Conditions or is harmful to other users, us, or third parties, or for any other reason.</p>
            </div>
          </section>

          {/* 11️⃣ Governing Law */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-blue-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-blue-100 text-blue-800 rounded-lg p-3 mr-4">
                
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Governing Law</h2>
            </div>
            <div className="pl-16 text-gray-700 space-y-4">
              <p>These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Pune, Maharashtra.</p>
            </div>
          </section>

          {/* 12️⃣ Changes to Terms */}
          <section className="bg-white rounded-xl p-8 shadow-md border-l-4 border-green-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-green-100 text-green-800 rounded-lg p-3 mr-4">
               
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Changes to Terms</h2>
            </div>
            <div className="pl-16 text-gray-700 space-y-4">
              <p>We reserve the right to modify these Terms and Conditions at any time. We will notify users of significant changes through email or platform notifications. Continued use of our services after changes constitutes acceptance of the modified terms.</p>
            </div>
          </section>

          {/* 13️⃣ Contact Information */}
          <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border border-blue-200">
            <div className="flex items-start mb-6">
              <div className="bg-blue-500 text-white rounded-lg p-3 mr-4">
               
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Contact Information</h2>
            </div>
            <div className="pl-16">
              <p className="text-gray-700 mb-4">
                For questions about these Terms and Conditions, please contact us:
              </p>
              <div className="bg-white rounded-lg p-6 shadow-inner">
                <div className="flex items-center mb-3">
                  <span className="text-blue-500 mr-3">📧</span>
                  <span className="font-semibold">Email:</span>
                  <a
                    href="mailto:legal@spaceswala.com"
                    className="text-blue-600 hover:text-blue-800 font-medium underline ml-2"
                  >
                    spaceswala@gmail.com
                  </a>
                </div>
                <div className="flex items-center mb-3">
                  <span className="text-blue-500 mr-3">📞</span>
                  <span className="font-semibold">Phone:</span>
                  <span className="text-gray-700 ml-2">+91-9270033002, 7709222331</span>
                </div>
                <div className="flex items-start">
                  <span className="text-blue-500 mr-3 mt-1">📍</span>
                  <div>
                    <span className="font-semibold">Address:</span>
                    <p className="text-gray-700 ml-2">
                     Sai Plaza, Telco Road, Pimpri, Pune, Maharashtra 411018
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        

        
      </main>
    </div>
  );
};

export default TermsAndConditions;