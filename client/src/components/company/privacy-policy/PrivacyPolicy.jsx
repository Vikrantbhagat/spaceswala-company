// src/pages/PrivacyPolicy.jsx
import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="bg-gray-50 min-h-screen text-gray-800">
      {/* 🔹 Hero Section */}
      <section
        className="relative bg-cover bg-center h-[65vh] flex flex-col items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=2000&q=80')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-wide text-white drop-shadow-lg">
            SpacesWala Privacy Policy
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200 leading-relaxed">
            Your privacy matters to us. Learn how SpacesWala collects, uses, and protects
            your data to ensure safe and transparent real estate experiences.
          </p>
        </div>
      </section>

      {/* 🔹 Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-14 leading-relaxed">
        {/* 1️⃣ Definitions of Terms */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Definitions of Terms</h2>
          <p>
            In this Privacy Policy, “you” or “user” refers to any individual who
            interacts with our website or services. “We”, “us”, “our” or
            “SpacesWala” refers to SpacesWala Real Estate Pvt. Ltd. “Services”
            include property listings, inquiries, transactions, and all
            associated online and offline support features provided by
            SpacesWala.
          </p>
        </section>

        {/* 2️⃣ Information We Collect */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Information We Collect</h2>
          <p>
            We collect information directly from you and indirectly through your
            interaction with our website and services. The types of data include:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>Personal details like your name, contact number, and email.</li>
            <li>Property preferences, transaction history, and inquiries.</li>
            <li>
              Location information, device data, and browsing behavior (e.g.,
              IP address, session duration, referring pages).
            </li>
            <li>
              Uploaded documents such as ID proofs or address verification (if
              required for transactions).
            </li>
          </ul>
        </section>

        {/* 3️⃣ Normal Information Usage About You */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">
            Normal Information Usage About You
          </h2>
          <p>
            The data we collect helps us provide better property recommendations,
            maintain communication, process bookings, and improve your browsing
            experience. We may use anonymized data to analyze trends,
            performance, and marketing efficiency but will never disclose
            personally identifiable details without consent.
          </p>
        </section>

        {/* 4️⃣ Our Information Sharing Policy */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Our Information Sharing Policy</h2>
          <p>
            We do not sell, rent, or trade your personal data. Information may
            only be shared with trusted service partners, payment processors,
            property developers, or legal authorities — strictly for legitimate
            business or compliance reasons. All third parties are bound by
            confidentiality agreements to ensure your data’s safety.
          </p>
        </section>

        {/* 5️⃣ Your Privacy Rights */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Your Privacy Rights</h2>
          <p>You have full control over your personal data. You may:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>Request access to or correction of your personal information.</li>
            <li>Withdraw consent for marketing communications.</li>
            <li>Request deletion of your stored data, where legally possible.</li>
            <li>Object to processing or restrict certain data uses.</li>
          </ul>
          <p className="mt-2">
            To exercise these rights, please contact our support team at{" "}
            <a href="mailto:privacy@spaceswala.com" className="text-blue-700">
              privacy@spaceswala.com
            </a>
            .
          </p>
        </section>

        {/* 6️⃣ Authenticity Responsibility */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Authenticity Responsibility</h2>
          <p>
            You are responsible for ensuring that the information you provide to
            SpacesWala is accurate, truthful, and up to date. Misrepresentation
            of identity or property details may result in suspension or legal
            action in accordance with applicable laws.
          </p>
        </section>

        {/* 7️⃣ Cookies, AI Ethics and Other Technologies */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Cookies, AI Ethics and Other Technologies</h2>
          <p>
            We use cookies and analytics technologies to personalize your
            experience and optimize our platform. Additionally, SpacesWala may
            deploy AI tools to recommend properties based on your browsing
            behavior — always adhering to transparency, fairness, and ethical
            AI practices. You can disable cookies anytime through browser
            settings, but some website functions may not operate properly.
          </p>
        </section>

        {/* 8️⃣ Data Storage and Retention Policy */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Data Storage and Retention Policy</h2>
          <p>
            Your personal information is securely stored on servers located in
            India and/or other compliant data centers. We retain your
            information for as long as it is necessary to provide services,
            resolve disputes, or comply with legal obligations. Upon expiry, the
            data is deleted or anonymized using industry-approved methods.
          </p>
        </section>

        {/* 9️⃣ Protection of Minor’s Information */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Protection of Minor’s Information</h2>
          <p>
            SpacesWala does not knowingly collect or store personal data from
            minors under 18 years of age. If such data is inadvertently obtained,
            it will be deleted immediately upon identification or upon parental
            request.
          </p>
        </section>

        {/* 🔟 Links to Outside / Third Party Websites */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Links to Outside / Third Party Websites</h2>
          <p>
            Our website may contain links to third-party sites. SpacesWala is
            not responsible for the privacy practices, content, or security of
            these external platforms. We encourage users to read the privacy
            policies of any linked websites before sharing information.
          </p>
        </section>

        {/* 11️⃣ Our Continued Commitment to Your Security */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">
            Our Continued Commitment to Your Security
          </h2>
          <p>
            We continually monitor, audit, and enhance our data protection
            systems to prevent unauthorized access or misuse of personal data.
            Our security measures include encryption, access control, and
            continuous compliance with data protection regulations.
          </p>
        </section>

        {/* 12️⃣ Addressing of Grievances */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Addressing of Grievances</h2>
          <div className="mt-3 bg-gray-100 p-5 rounded-xl border border-gray-200">
            <p>
              Any complaint or grievance relating to the processing of
              information should be sent in writing to U Tech.
            </p>
            <p className="mt-3">
              📧 Email:{" "}
              <a
                href="mailto:enquiry@usystem.software"
                className="text-blue-700 hover:underline"
              >
                enquiry@usystem.software
              </a>
              <br />
              📍 Office no.02,15, Zeroboyz Chowk, Nehru Nagar, Pune,
              Pimpri-Chinchwad, Maharashtra - 411018
            </p>
          </div>
        </section>

        {/* 13️⃣ Policy Changes */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Policy Changes</h2>
          <p>
            SpacesWala reserves the right to modify or update this Privacy
            Policy at any time. Updates will be reflected on this page with a
            revised “Last Updated” date. Significant changes will be
            communicated to users through email or website notifications.
          </p>
        </section>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
