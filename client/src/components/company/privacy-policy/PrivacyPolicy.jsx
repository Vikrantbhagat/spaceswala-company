import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {

  // Removed PolicySection component as the new layout is flat

  return (
    <div className="min-h-screen bg-white"> 
      
      {/* --- Hero Banner Section --- */}
      <section 
        className="py-48 flex items-center justify-center relative" 
        style={{ 
          backgroundColor: '#2e6b72', 
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
          backgroundImage: 'url("path/to/your/image_916d9e.png")',
          backgroundBlendMode: 'multiply'
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-7xl font-light text-white z-10" 
        >
          Privacy Policy
        </motion.h1>
        <div className="absolute inset-0 bg-black opacity-30"></div>
      </section>

      {/* --- Policy Content Section (Updated to match the U Tech style) --- */}
      <section className="container mx-auto px-6 py-16 max-w-5xl">
        
        {/* Top-Level Summary Paragraph */}
        <p className="text-lg text-gray-700 mb-12 text-center">
          We take your privacy seriously. **Spaceswala** remains committed to respecting your privacy while you use our website. The policy below is applicable to our site visitor information collection practices.
        </p>

        {/* Last Updated Date */}
        <p className="text-md text-gray-500 mb-10 text-center">
          Last updated: November 4, 2024
        </p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-12 text-gray-600"
        >

          {/* 1. Definitions of Terms */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold border-b-2 pb-1" style={{ color: '#2e6b72', borderColor: '#2e6b72' }}>
              Definitions of Terms
            </h2>
            <p>
              Any information relating to a natural person is termed **"Personally Identifiable Information" (or "PII")**. Either indirectly or directly, this information, used in combination with other information available or likely available to a corporate body, is capable and can possibly identify such a person.
            </p>
          </div>

          {/* 2. Information We Collect */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold border-b-2 pb-1" style={{ color: '#2e6b72', borderColor: '#2e6b72' }}>
              Information We Collect 📝
            </h2>
            <p>
              Unless you choose to fill out and submit your information on our website through our specifically provided forms, interactive live chat features, or other means, Spaceswala does not collect Personally Identifiable Information about you. In order to provide our visitors with a better experience and usability, we do automatically collect certain information. When you visit our website, we collect the operating system you use, your IP address, and the browser you are using in order to provide a better, more personal experience.
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li className="text-gray-700">
                We collect operating system, IP address, and browser details for usability improvements.
              </li>
              <li className="text-gray-700">
                Information is processed to establish communications with clients/customers or respond to inquiries.
              </li>
            </ul>
          </div>
          
          {/* 3. Normal Information Usage About You */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold border-b-2 pb-1" style={{ color: '#2e6b72', borderColor: '#2e6b72' }}>
              Normal Information Usage About You 🛠️
            </h2>
            <p>
              To improve our website, we use certain information to analyze our site usage. Any Personally Identifiable Information you provide is used to respond to your inquiry or process an application form you completed on our website. We may also use it to respond to legal process or as required by law in response to a subpoena, law enforcement agency, court order, to take action against any potential threat to the physical safety of a person or any illegal activity.
            </p>
            <p>Your information is used to:</p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li className="text-gray-700">Provide and maintain our services, including scheduling consultations and managing design projects.</li>
              <li className="text-gray-700">Communicate with you regarding project updates, invoices, and service announcements.</li>
              <li className="text-gray-700">Improve our website, services, and marketing efforts based on usage data.</li>
              <li className="text-gray-700">Fulfill legal and regulatory requirements.</li>
            </ul>
          </div>

          {/* 4. Our Information Sharing Policy */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold border-b-2 pb-1" style={{ color: '#2e6b72', borderColor: '#2e6b72' }}>
              Our Information Sharing Policy 🤝
            </h2>
            <p>
              We may share your Personally Identifiable Information within Spaceswala, authorized third-party agents in any part of the world, or our business partners for purposes of data enrichment, storage, processing, or to provide services to a transaction that was requested, after ensuring that such entities are they, themselves bound contractually by data privacy obligations.
            </p>
            <p>We do not sell your personal data. We may share your information with:</p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li className="text-gray-700">
                **Service Providers:** Third parties who assist us in operating our website, conducting our business (e.g., project management software, payment processors), or serving our users, provided they agree to keep this information confidential.
              </li>
              <li className="text-gray-700">
                **Legal Requirements:** When required by law or in response to valid requests by public authorities (e.g., a court order).
              </li>
              <li className="text-gray-700">
                **Business Transfers:** In connection with any merger, sale of company assets, or acquisition.
              </li>
            </ul>
          </div>

          {/* 5. Security of Data */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold border-b-2 pb-1" style={{ color: '#2e6b72', borderColor: '#2e6b72' }}>
              Security of Data 🔒
            </h2>
            <p>
              The security of your data is important to us. We implement a variety of security measures to maintain the safety of your personal information when you place an order or enter, submit, or access your personal information. However, no method of transmission over the Internet is 100% secure.
            </p>
          </div>

          {/* 6. Your Data Protection Rights */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold border-b-2 pb-1" style={{ color: '#2e6b72', borderColor: '#2e6b72' }}>
              Your Data Protection Rights 👤
            </h2>
            <p>Depending on your location, you may have the right to:</p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li className="text-gray-700">Access, update, or delete the information we have on you.</li>
              <li className="text-gray-700">Object to the processing of your data.</li>
              <li className="text-gray-700">Withdraw consent at any time where we rely on consent to process your personal information.</li>
            </ul>
            <p className="mt-4">
                To exercise these rights, please contact us at the details provided below.
            </p>
          </div>

          {/* 7. Contact Us */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold border-b-2 pb-1" style={{ color: '#2e6b72', borderColor: '#2e6b72' }}>
              Contact Us
            </h2>
            <p>If you have any questions about this Privacy Policy, please contact us:</p>
            <p>**Email:** privacy@spaceswala.com</p>
            <p>**Address:** [Your Company Address Here]</p>
          </div>

        </motion.div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;