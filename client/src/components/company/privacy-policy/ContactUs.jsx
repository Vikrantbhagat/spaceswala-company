import React from "react";

const ContactUs = () => {
  return (
    <section className="bg-white py-14">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">
          Get in Touch with Us
        </h2>
        <p className="text-gray-600 mb-8">
          Have questions about our services or privacy policy? Reach out and our
          team will get back to you soon.
        </p>

        <div className="space-y-3">
          <p>
            📧{" "}
            <a
              href="mailto:enquiry@usystem.software"
              className="text-blue-700 hover:underline"
            >
              enquiry@usystem.software
            </a>
          </p>
          <p>📍 Office no.02, 15, Zeroboyz Chowk, Nehru Nagar, Pune, Maharashtra - 411018</p>
          <p>📞 +91 98765 43210</p>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
