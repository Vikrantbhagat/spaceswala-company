import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const contactInfo = [
  { icon: Mail, title: "Email Address", text: "support@spaceswala.com", href: "mailto:support@spaceswala.com" },
  { icon: Phone, title: "Phone Support", text: "+91 98765 43210", href: "tel:+919876543210" },
  { icon: MapPin, title: "Office Location", text: "SpacesWala HQ, Mumbai, India", href: "#" },
];

const HomeContact = () => {
  return (
    <section
      id="contact"
      className="relative bg-gray-50 text-gray-900 py-24 px-6 lg:px-20 overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-blue-100/20 opacity-40 transform -skew-y-6 -translate-x-1/2 origin-top-left hidden md:block"></div>

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-24 items-center z-10">
        {/* Left Information Section */}
        <div className="space-y-10 order-2 md:order-1">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-snug">
            Get in <span className="text-blue-600">Touch</span>
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed max-w-lg">
            Whether you have questions about our premium <strong>listings</strong>, need <strong>investment</strong> advice, or want to schedule a viewing, our dedicated team is here to provide exceptional support.
          </p>

          {/* Contact Info Cards */}
          <div className="space-y-6">
            {contactInfo.map(({ icon: Icon, title, text, href }, idx) => (
              <a
                key={idx}
                href={href}
                target={title === "Office Location" ? "_self" : "_blank"}
                className="flex items-center space-x-4 p-5 bg-white rounded-2xl shadow-lg border-l-4 border-blue-500 hover:shadow-2xl hover:border-blue-700 transition-all duration-300"
              >
                <div className="p-3 bg-blue-600 rounded-xl text-white shadow-md flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-gray-900">{title}</h4>
                  <p className="text-lg font-medium text-gray-700 mt-0.5">{text}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="relative bg-white/95 backdrop-blur-md rounded-2xl p-8 sm:p-12 shadow-2xl border border-gray-200 order-1 md:order-2">
          <h3 className="text-3xl font-bold mb-8 text-gray-900">Send us a Message</h3>
          <form className="space-y-6">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-4 border border-gray-300 rounded-lg bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 shadow-sm"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-4 border border-gray-300 rounded-lg bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 shadow-sm"
            />
            <textarea
              rows="5"
              placeholder="How can we assist you today?"
              className="w-full p-4 border border-gray-300 rounded-lg bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 resize-none shadow-sm"
            ></textarea>
            <button
              type="submit"
              className="w-full flex items-center justify-center bg-blue-600 text-white py-3 px-6 rounded-xl font-semibold text-lg shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition-all duration-300 transform hover:scale-[1.02]"
            >
              <Send className="w-5 h-5 mr-2" /> Submit Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HomeContact;
