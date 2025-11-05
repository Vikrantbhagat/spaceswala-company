import React from "react";
import { motion } from "framer-motion";
import ContactSection from "../privacy-policy/ContactUs";

const PrivacyPolicy = () => {
  const tealColor = "#2e6b72"; // Brand color

  // --- Reusable Heading Component (Uniform Style) ---
  const PolicyHeading = ({ firstWord, restOfTitle }) => (
    <h2
      className="text-2xl font-semibold mb-6 tracking-wide"
      style={{
        color: tealColor,
         fontFamily:  "'Inter', 'Poppins', 'Nunito Sans', sans-serif",
        letterSpacing: "0.5px",
      }}
    >
      <span
        style={{
          borderBottom: `2px solid ${tealColor}`,
          paddingBottom: "3px",
          display: "inline-block",
          marginRight: "4px",
        }}
      >
        {firstWord}
      </span>
      {restOfTitle}
    </h2>
  );

  // --- Reusable Section Wrapper ---
  const PolicySection = ({ firstWord, restOfTitle, children }) => (
    <div className="mb-12">
      <PolicyHeading firstWord={firstWord} restOfTitle={restOfTitle} />
      <div
        style={{
          fontFamily: "Times New Roman, Times, serif",
          color: "#1a1a1a",
          fontSize: "17px",
          lineHeight: "1.8",
          textAlign: "justify",
        }}
      >
        {children}
      </div>
    </div>
  );

  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "Times New Roman, Times, serif" }}
    >
      {/* --- Hero Section --- */}
      <section
        className="py-80 flex items-center justify-center relative"
        style={{
          backgroundColor: tealColor,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundImage: 'url("path/to/your/image_916d9e.png")',
          backgroundBlendMode: "multiply",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-7xl font-light text-white z-10"
          style={{ fontFamily: "Times New Roman, Times, serif" }}
        >
          Privacy Policy
        </motion.h1>
        <div className="absolute inset-0 bg-black opacity-30"></div>
      </section>

      {/* --- Main Content --- */}
      <section className="container mx-auto px-4 py-16 max-w-5xl">
        <h2
          className="text-3xl font-semibold text-gray-900 mb-6 text-center"
          style={{ fontFamily: "Times New Roman, Times, serif" }}
        >
          Spaceswala Privacy Policy
        </h2>

        <p
          style={{
            fontFamily: "Times New Roman, Times, serif",
            color: "#1a1a1a",
            fontSize: "17px",
            lineHeight: "1.8",
            textAlign: "justify",
            marginBottom: "2rem",
          }}
        >
          At <strong>Spaceswala</strong>, protecting your privacy is our highest
          priority. We collect only the information necessary to provide you
          with quality service, maintain security, and improve your overall
          experience. This policy details the nature of the information we
          collect, how we use and safeguard it, and your rights in relation to
          that information.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.1 }}
          className="text-gray-600"
        >
          <PolicySection firstWord="Definitions" restOfTitle=" of Terms">
            <p>
              Personally Identifiable Information (PII)
              refers to any data that can identify an individual, such as name,
              address, email, phone number, or IP address. This also includes
              information combined with other data that could reasonably
              identify you.
            </p>
            <p className="mt-4">
              Non-Personal Data includes aggregated or
              anonymized information that cannot directly identify you, such as
              browser type, operating system, referral URLs, and general
              geographic location.
            </p>
          </PolicySection>

          <PolicySection firstWord="Information" restOfTitle=" We Collect">
            <ul className="list-disc ml-6 space-y-2">
              <li>
                Information you provide voluntarily: Data
                shared through registration forms, contact requests, surveys, or
                feedback, including your name, email, and phone number.
              </li>
              <li>
                    Automatically collected information:Technical
                details such as your IP address, device identifiers, browser
                type, access times, and visited pages.
              </li>
              <li>
                Cookies and tracking technologies:We use
                cookies and analytics tools like Google Analytics to monitor
                usage trends and improve performance.
              </li>
            </ul>
          </PolicySection>

          <PolicySection firstWord="Normal" restOfTitle=" Information Usage About You">
            <p>
              We use your data primarily to ensure the smooth operation of our
              website and services. This includes:
            </p>
            <ul className="list-disc ml-6 space-y-2 mt-2">
              <li>Processing your inquiries and service requests.</li>
              <li>Improving the design, content, and functionality of our site.</li>
              <li>
                Sending notifications, service updates, or promotional content
                (only with your consent).
              </li>
              <li>Complying with legal obligations and internal policies.</li>
            </ul>
          </PolicySection>

          <PolicySection firstWord="Our" restOfTitle=" Information Sharing Policy">
            <p>
              We value your trust and do not sell or trade your data. However,
              information may be shared under limited, secure circumstances:
            </p>
            <ul className="list-disc ml-6 space-y-2 mt-2">
              <li>
                With service providers for hosting, analytics, or maintenance.
              </li>
              <li>To comply with legal or regulatory requests.</li>
              <li>
                During business transfers such as mergers or acquisitions, with
                equivalent protection guarantees.
              </li>
            </ul>
          </PolicySection>

          <PolicySection firstWord="Your" restOfTitle=" Privacy Rights">
            <p>
              Visitors to our site may have certain rights pertaining to their
              Personally Identifiable Information that are provided under
              applicable law. These rights are:
            </p>
            <ul className="list-disc ml-6 space-y-2 mt-3">
              <li>
                The right to request access to your Personally
                Identifiable Information and related processing activities.
              </li>
              <li>
                The right to request rectification of any
                inaccurate or incomplete Personally Identifiable Information.
              </li>
              <li>
                The right to request erasure of your Personally
                Identifiable Information under certain circumstances.
              </li>
              <li>
                The right to request restriction of processing
                your Personally Identifiable Information under certain
                circumstances.
              </li>
              <li>
                The right to object to your Personally
                Identifiable Information being processed under certain
                circumstances.
              </li>
              <li>
                The right to data portability— to receive your
                provided Personally Identifiable Information from us (as a
                controller) in a machine-readable, commonly used format under
                certain circumstances.
              </li>
              <li>
                <>The right to report a complaint</> to a
                supervisory authority.
              </li>
              <li>
                The right to withdraw consent at any time by
                contacting us.
              </li>
            </ul>
            
          </PolicySection>

          <PolicySection firstWord="Opt Out and" restOfTitle=" Withdrawal Rights">
            <p>
              You can opt out of promotional emails anytime by clicking the
              “unsubscribe” link or emailing us directly. We respect your
              choices and will process such requests promptly.
            </p>
          </PolicySection>

          <PolicySection firstWord="Authenticity" restOfTitle=" Responsibility">
            <p>
              You are responsible for ensuring that any personal details shared
              are accurate and current. Spaceswala is not liable for damages
              resulting from incorrect or misleading information provided by
              users.
            </p>
          </PolicySection>

          <PolicySection firstWord="Cookies, AI Ethics" restOfTitle=" and Other Technologies">
            <p>
              We use cookies to personalize your experience and analyze traffic.
              You may disable cookies in your browser settings, but some
              features may not function properly.
            </p>
            <p className="mt-4">
              Any Artificial Intelligence tools used by Spaceswala adhere to
              ethical principles — transparency, fairness, and respect for user
              privacy — ensuring that AI decisions do not discriminate or misuse
              your data.
            </p>
          </PolicySection>

          <PolicySection firstWord="Data Storage" restOfTitle=" and Retention Policy">
            <p>
              Your personal data is securely stored using encryption, firewalls,
              and restricted access controls. Data is retained only for as long
              as required to fulfill the purpose for which it was collected or
              as mandated by law.
            </p>
          </PolicySection>

          <PolicySection firstWord="Protection" restOfTitle=" of Minor's Information">
            <p>
              Our services are not intended for children under 18 years of age.
              We do not knowingly collect or store data from minors. If such
              data is found, it will be permanently deleted.
            </p>
          </PolicySection>

          <PolicySection firstWord="Links to Outside /" restOfTitle=" Third Party Websites">
            <p>
              Spaceswala’s website may link to external sites for reference or
              convenience. These sites operate independently and are not covered
              by our privacy policy. We recommend reviewing their policies
              before sharing personal information.
            </p>
          </PolicySection>

          <PolicySection firstWord="Our Continued" restOfTitle=" Commitment to Your Security">
            <p>
              We conduct regular audits, implement SSL encryption, and monitor
              systems to protect data against unauthorized access or breaches.
              In case of a security incident, users will be notified promptly in
              accordance with data protection laws.
            </p>
          </PolicySection>

          <PolicySection firstWord="Addressing" restOfTitle=" of Grievances">
            <ul className="list-disc ml-6 space-y-2">
              <li>
                Email: spaceswala@gmail.com
              </li>
              <li>
                Office:Sai Plaza, Telco Road, Pimpri, Pune,
                Maharashtra 411018
              </li>
            </ul>
          </PolicySection>

          <PolicySection firstWord="Policy" restOfTitle=" Changes">
            <p>
              We may update this policy periodically to comply with evolving
              legal standards or operational requirements. Any updates will be
              published on our website with a “Last Updated” date.
            </p>
          </PolicySection>

        
          {/* <div
            style={{
              fontFamily: "Times New Roman, Times, serif",
              color: "#1a1a1a",
              fontSize: "17px",
              lineHeight: "1.8",
              textAlign: "justify",
            }}
          >
            
            
          </div> */}
        </motion.div>
      </section>
      {/* ✅ Replace old contact section with new reusable component */}
          <ContactSection />
    </div>
  );
};

export default PrivacyPolicy;
