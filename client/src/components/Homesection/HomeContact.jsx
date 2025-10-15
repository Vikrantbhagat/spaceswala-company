import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const contactInfo = [
  { icon: Mail, text: "spaceswala@gmail.com", href: "mailto:support@spaceswala.com" },
  { icon: Phone, text: "+919270033002", href: "tel:+91 9270033002" },
  { icon: MapPin, text: "SpacesWala HQ : Saiplaza Telco Road Pimpri,Pune", href: "#" },
];

const HomeContact = () => {
  return (
    <section className="relative py-14 px-6 sm:px-10 bg-gradient-to-b from-blue-50 via-white to-gray-50 overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl -translate-x-20 -translate-y-20"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-teal-200/40 rounded-full blur-3xl translate-x-20 translate-y-20"></div>

      <div className="relative max-w-5xl mx-auto text-center mb-10">
        <h2 className="text-4xl font-extrabold text-gray-900">
          Let’s <span className="text-blue-600">Connect</span>
        </h2>
        <p className="text-gray-600 mt-3 text-lg">
          We’d love to hear from you — drop a quick message or reach us directly.
        </p>
      </div>

      <div className="relative max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Contact Info */}
        <div className="space-y-4">
          {contactInfo.map(({ icon: Icon, text, href }, idx) => (
            <a
              key={idx}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 p-4 bg-white/70 backdrop-blur-lg border border-gray-100 rounded-xl shadow-sm hover:shadow-lg hover:border-blue-400 transition-all duration-300 group"
            >
              <div className="p-3 bg-blue-600 text-white rounded-lg group-hover:scale-105 transition">
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-gray-800 font-medium">{text}</p>
            </a>
          ))}
        </div>

        {/* Compact Contact Form */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Message</h3>
          <form className="space-y-3">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
            <textarea
              rows="3"
              placeholder="Message"
              className="w-full p-3 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
            ></textarea>
            <button
              type="submit"
              className="w-full flex items-center justify-center bg-blue-600 text-white py-3 rounded-lg font-medium shadow-md hover:bg-blue-700 hover:shadow-blue-400/40 hover:scale-[1.02] transition"
            >
              <Send className="w-4 h-4 mr-2" /> Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HomeContact;
