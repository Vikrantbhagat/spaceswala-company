import React from "react";
import { motion } from "framer-motion";
import ContactSection from "../privacy-policy/ContactUs"; // Assuming this path is correct

const TermsAndConditions = () => {
  const tealColor = "#2e6b72"; // Brand color

  // --- Reusable Heading Component ---
  const PolicyHeading = ({ firstWord, restOfTitle }) => (
    <h2
      className="text-2xl font-semibold mb-6 tracking-wide"
      style={{
        color: tealColor,
        fontFamily: "Times New Roman, Times, serif",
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
          // *** ONLY CHANGE MADE HERE ***
         backgroundImage: 'url("https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")',
          // *** END OF CHANGE ***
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
          Terms & Conditions
        </motion.h1>
        <div className="absolute inset-0 bg-black opacity-30"></div>
      </section>

      {/* --- Main Content --- */}
      <section className="container mx-auto px-4 py-16 max-w-5xl">
        <h2
          className="text-3xl font-semibold text-gray-900 mb-6 text-center"
          style={{ fontFamily: "Roboto, sans-serif" }}
        >
          Spaceswala Terms & Conditions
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
          Welcome to <strong>Spaceswala</strong>. These Terms and Conditions
          govern your use of our website and services. By accessing or using our
          site, you agree to comply with and be bound by these terms.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.1 }}
          className="text-gray-600"
        >
          <PolicySection firstWord="Website" restOfTitle=" Ownership & Agreement">
            <p>
              The Spaceswala website is owned and operated by Spaceswala Pvt.
              Ltd. These Terms and Conditions constitute a legally binding agreement
              between you and Spaceswala. Accessing, browsing, or otherwise using
              the website constitutes your express acceptance of all the terms and
              conditions laid out herein.If you disagree with any part of these
              terms, you must immediately cease use of the website and services.
            </p>
          </PolicySection>

          <PolicySection firstWord="Copyright" restOfTitle=" & Intellectual Property">
            <p>
              All materials and content available on this site, including, but not
              limited to, text, graphics, logos, images, design layouts, software,
              and video material, are the exclusive property of Spaceswala Pvt. Ltd.
              or its content suppliers and are protected by applicable copyright and
              intellectual property laws. You are granted a non-exclusive,
              non-transferable, revocable license to access and use the website
              strictly in accordance with these Terms. You may not modify,
              reproduce, publish, distribute, sell, or create derivative works from
              any content without our prior written permission.
            </p>
          </PolicySection>

          <PolicySection firstWord="Business" restOfTitle=" Relationships">
            <p>
              Reference to third-party companies, services, or products on our
              website (e.g., through partnerships, client mentions, or embedded
              links) does not constitute or imply an endorsement, sponsorship, or
              recommendation by Spaceswala unless explicitly stated otherwise.
              Spaceswala may facilitate connections but is not a party to any
              contracts or agreements you enter into with third parties. We assume
              no responsibility or liability for the quality, accuracy,
              legality, or performance of services or products offered by such
              external entities.
            </p>
          </PolicySection>

          <PolicySection firstWord="Trademark" restOfTitle=" Notices">
            <p>
              'Spaceswala' and the Spaceswala logo are registered or
              unregistered trademarks of Spaceswala Pvt. Ltd. All other product
              names, company names, logos, service marks, and trade names used on
              this site are the trademarks of their respective owners. Unauthorized
              use, including reproduction, imitation, or use in connection with any
              product or service that is not Spaceswala’s, is strictly
              prohibited and may constitute a violation of intellectual property
              rights.
            </p>
          </PolicySection>

          <PolicySection firstWord="Privacy" restOfTitle=" Overview">
            <p>
              Spaceswala respects and is committed to protecting your privacy and
              personal information. This Terms and Conditions document should be
              read in conjunction with our Privacy Policy, which details the
              types of personal information we collect, the methods of collection,
              how we use this data, and your rights concerning your personal
              data. By accepting these Terms, you also acknowledge and consent to
              the data practices described in our Privacy Policy.** We encourage
              you to review the Privacy Policy regularly.
            </p>
          </PolicySection>

          <PolicySection firstWord="Information" restOfTitle=" Collection">
            <p>
              We collect information to provide you with an efficient,
              personalized, and secure experience. The types of data we collect
              may include:
            </p>
            <ul style={{ marginLeft: "1.5rem", listStyleType: "disc" }}>
              <li>
                <strong>Personal Details:</strong> Such as your name, phone
                number, address, and email address, when you register, make
                inquiries, or subscribe to our services.
              </li>
              <li>
                <strong>Usage Data:</strong> Including IP addresses, browser
                types, operating systems, device identifiers, and interaction
                patterns with our website. This helps us improve site
                performance and user experience.
              </li>
              <li>
                <strong>Cookies & Tracking Technologies:</strong> We use cookies
                and analytics tools to enhance functionality and understand user
                preferences. You can control cookie settings through your
                browser.
              </li>
              <li>
                <strong>Third-Party Data:</strong> Occasionally, we may receive
                information about you from trusted partners, such as payment
                processors or service integrations, to fulfill our contractual
                obligations.
              </li>
            </ul>
            <p className="mt-4">
              All collected data is stored securely and used strictly for
              legitimate business purposes, including communication, service
              improvement, fraud prevention, and personalization. We never sell
              or rent your personal data. For more information, refer to our{" "}
              Privacy Policy.
            </p>
          </PolicySection>

          <PolicySection firstWord="Limited" restOfTitle=" License">
            <p>
              You are granted a limited, revocable, non-exclusive, and
              non-transferable license to access and make personal,
              non-commercial use of this website. This license explicitly
              prohibits any commercial use of the site or its contents,
              collection and use of any product listings or descriptions, any
              derivative use of the site or its content, or any use of data mining,
              robots, or similar data gathering and extraction tools. Any
              unauthorized use automatically terminates the permission or license
              granted by Spaceswala.
            </p>
          </PolicySection>

          <PolicySection firstWord="Third-Party" restOfTitle=" Content">
            <p>
              The Spaceswala website may contain links, embedded media,
              advertisements, or references to third-party websites and
              services. These external links are provided for your convenience
              and do not constitute our endorsement or guarantee of their
              accuracy, reliability, or legality.
            </p>
            <p className="mt-3">
              We do not control or assume responsibility for the content,
              privacy practices, or data security policies of these third-party
              platforms. Once you navigate to a third-party site, you are bound
              by its own terms and privacy policy.
            </p>
            <p className="mt-3">
              Any transactions, communications, or interactions with such
              third-party entities are solely between you and the respective
              party. Spaceswala disclaims any liability for damages, losses, or
              disputes arising from such interactions.
            </p>
          </PolicySection>

          <PolicySection firstWord="No" restOfTitle=" Warranties">
            <p>
              THE WEBSITE AND ALL INFORMATION, CONTENT, MATERIALS, AND SERVICES
              INCLUDED ON OR OTHERWISE MADE AVAILABLE TO YOU THROUGH THE WEBSITE
              ARE PROVIDED BY SPACESWALA ON AN “AS IS” AND “AS AVAILABLE” BASIS,
              WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.
            </p>
            <p className="mt-3">
              We do not warrant that the website or its content is free of viruses
              or other harmful components. We are not responsible for any damage
              to your computer system, loss of data, or other harm that results
              from your access to or use of the content.
            </p>
          </PolicySection>

          <PolicySection firstWord="Indemnity" restOfTitle="">
            <p>
              You agree to indemnify, defend, and hold harmless Spaceswala,
              its parent company, subsidiaries, affiliates, officers, directors,
              employees, agents, and partners from and against any and all claims,
              liabilities, damages, losses, costs, expenses, or fees (including
              reasonable attorneys' fees) arising out of or relating to:
            </p>
            <ul style={{ marginLeft: "1.5rem", listStyleType: "disc" }}>
              <li>Your breach or violation of these Terms and Conditions.</li>
              <li>Your use of the website and services.</li>
              <li>Your violation of any rights of a third party, including intellectual property rights.</li>
            </ul>
            <p className="mt-3">
              This obligation to indemnify survives the termination of these Terms
              and your use of the website.
            </p>
          </PolicySection>

          <PolicySection firstWord="Disclaimer" restOfTitle="">
            <p>
              The materials and services on the Spaceswala website are provided
              for general informational purposes only. While we strive to
              maintain accurate, current, and reliable content, we do not
              guarantee its completeness, accuracy, or suitability for any
              specific purpose.
            </p>
            <p className="mt-3">
              Spaceswala disclaims all liability for errors, omissions, or
              technical issues that may interrupt or affect website access. Use
              of the site and reliance on any content are at your own risk. We
              are not liable for any losses or damages resulting from reliance
              on the content, including data corruption, loss of profits, or
              unauthorized access.
            </p>
          </PolicySection>

          <PolicySection firstWord="Changes" restOfTitle="">
            <p>
              Spaceswala reserves the right, at its sole discretion, to change,
              modify, add, or remove portions of these Terms and Conditions at
              any time. It is your responsibility to check these Terms periodically
              for changes. Updates will be posted with a revised “Last Updated”
              date at the top of the policy page. Your continued use of the
              website following the posting of changes will mean that you accept and
              agree to the revised terms.
            </p>
          </PolicySection>

          <PolicySection
            firstWord="International"
            restOfTitle=" Users & Choice of Law"
          >
            <p>
              This website is controlled and operated by Spaceswala from its
              offices in India. Access from other locations is at your own
              initiative, and you are responsible for compliance with local
              laws where applicable.
            </p>
            <p className="mt-3">
              By using our website, you agree that any disputes arising out of
              or relating to these Terms shall be governed by and construed in
              accordance with the laws of India, without regard to its conflict
              of law principles.
            </p>
            <p className="mt-3">
              All disputes shall be subject to the exclusive jurisdiction of the
              courts located in Pune, Maharashtra. If any
              portion of these Terms is found invalid or unenforceable, the
              remaining provisions shall continue in full effect.
            </p>
          </PolicySection>

          <PolicySection firstWord="Security" restOfTitle="">
            <p>
              We prioritize the security of our website and user data. We
              implement commercially reasonable security measures, including
              encryption, firewalls, and secure server hosting, to protect against
              unauthorized access, disclosure, alteration, or destruction of the
              data we hold. However, you acknowledge that no data transmission
              over the Internet or any wireless network can be guaranteed to be
              100% secure. You use the site and transmit information to us at
              your own risk. We are not liable for the interception of data by
              third parties.
            </p>
          </PolicySection>

          <PolicySection firstWord="Anti-Bribery" restOfTitle=" and Corruption">
            <p>
              Spaceswala is committed to conducting its business ethically and
              with integrity. We maintain a zero-tolerance policy toward
              all forms of bribery and corruption, in accordance with applicable
              national and international laws. All employees, contractors,
              partners, and suppliers are expected to adhere to the highest standards
              of integrity and transparency. Any actual or suspected breach of this
              policy should be reported immediately.
            </p>
          </PolicySection>

          <PolicySection firstWord="Equality" restOfTitle=" and Diversity Statements">
            <p>
              Spaceswala is dedicated to promoting a culture of equality,
              inclusivity, and diversity in all aspects of its business
              operations and services. We do not discriminate on the basis of
              race, color, religion, gender, sexual orientation, age, national
              origin, disability, or any other characteristic protected by law. We
              are committed to providing an inclusive environment for our users,
              partners, and employees.
            </p>
          </PolicySection>
        </motion.div>
      </section>

      {/* Reuse Contact Section */}
      <ContactSection />
    </div>
  );
};

export default TermsAndConditions;