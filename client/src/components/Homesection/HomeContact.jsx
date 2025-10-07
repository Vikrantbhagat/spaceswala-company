import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const HomeContact = () => {
  return (
    <section
      id="contact"
      className="relative bg-gradient-to-br from-[#F7FAFC] via-[#ECF2F8] to-[#E4EBF5] text-gray-900 py-24 px-6 lg:px-20 overflow-hidden"
    >
      {/* Background decorative shapes */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-teal-300 opacity-20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-blue-300 opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-cyan-200 opacity-20 rounded-full blur-3xl"></div>

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center z-10">
        
        {/* Left Information Section */}
        <div className="space-y-8">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-snug">
            Get in <span className="text-teal-500">Touch</span> with Us
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed max-w-lg">
            Have questions about our <span className="font-semibold text-gray-900">properties</span>,
            <span className="text-teal-600 font-medium"> services</span>, or
            <span className="text-blue-600 font-medium"> investment opportunities</span>?  
            Our dedicated team at <span className="font-semibold text-gray-900">SpacesWala</span> is here to help you every step of the way.
          </p>

          {/* Contact Info Cards */}
          <div className="space-y-5">
            {[
              { icon: Mail, text: "support@spaceswala.com" },
              { icon: Phone, text: "+91 98765 43210" },
              { icon: MapPin, text: "SpacesWala HQ, Mumbai, India" },
            ].map(({ icon: Icon, text }, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-4 bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300"
              >
                <div className="p-3 bg-gradient-to-tr from-teal-400 to-blue-400 rounded-xl text-white shadow-md">
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-lg font-medium text-gray-800">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="relative bg-white/70 backdrop-blur-2xl border border-gray-200 rounded-3xl p-10 shadow-2xl hover:shadow-3xl transition-all duration-500">
          {/* Subtle gradient glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-100/40 to-blue-100/30 rounded-3xl pointer-events-none"></div>

          <div className="relative z-10">
            <h3 className="text-2xl font-semibold mb-6 text-gray-900 border-l-4 border-teal-400 pl-3">
              Send us a Message
            </h3>
            <form className="space-y-5">
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-4 border border-gray-300 rounded-xl bg-white/60 text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all duration-300"
                />
              </div>
              <div className="space-y-2">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full p-4 border border-gray-300 rounded-xl bg-white/60 text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all duration-300"
                />
              </div>
              <div className="space-y-2">
                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className="w-full p-4 border border-gray-300 rounded-xl bg-white/60 text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all duration-300 resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center bg-gradient-to-r from-teal-500 via-blue-500 to-cyan-400 text-white py-3 px-6 rounded-xl font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-transform duration-300"
              >
                <Send className="w-5 h-5 mr-2" /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeContact;
