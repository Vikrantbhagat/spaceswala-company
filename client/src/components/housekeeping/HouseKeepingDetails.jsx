// src/components/housekeeping/HouseKeepingDetails.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import housekeepingData from "./HouseKeepingData";
import { 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  Users, 
  Shield, 
  Star, 
  Calendar,
  MapPin,
  Phone,
  MessageCircle,
  Heart,
  Share2,
  Sparkles,
  Leaf,
  Recycle,
  Zap,
  Award,
  Clock4
} from "lucide-react";

const HouseKeepingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);
  
  const service = housekeepingData.find((item) => item.id === parseInt(id));

  if (!service) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold text-gray-700">Service not found!</h2>
      </div>
    );
  }

  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", 
    "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
  ];

  const handleBookNow = () => {
    if (!selectedDate || !selectedTime) {
      alert("Please select date and time for booking");
      return;
    }
    // Navigate to booking page or show confirmation
    alert(`Booking confirmed for ${selectedDate} at ${selectedTime}`);
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="mt-20 font-sans">
      {/* 🔙 Back Button */}
      <div className="max-w-7xl mx-auto px-6 mb-6">
        <motion.button
          onClick={() => navigate(-1)}
          className="flex items-center text-blue-600 hover:text-blue-800 font-medium bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200 hover:shadow-md transition-all"
          whileHover={{ x: -5 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="mr-2" size={20} /> Back to Services
        </motion.button>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Service Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* 🖼 Hero Image with Overlay */}
            <motion.section
              className="relative h-[400px] bg-cover bg-center rounded-3xl shadow-2xl overflow-hidden"
              style={{ backgroundImage: `url(${service.image})` }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-3xl"></div>
              
              {/* Badges */}
              <div className="absolute top-6 left-6 flex flex-wrap gap-3">
                <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Star className="h-3 w-3 fill-current" />
                  Popular Choice
                </span>
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Leaf className="h-3 w-3" />
                  Eco-Friendly
                </span>
                {service.discount && (
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {service.discount}% OFF
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="absolute top-6 right-6 flex gap-3">
                <motion.button
                  onClick={toggleFavorite}
                  className="bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-white/30 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Heart 
                    className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}`} 
                  />
                </motion.button>
                <motion.button
                  className="bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-white/30 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Share2 className="h-5 w-5 text-white" />
                </motion.button>
              </div>

              {/* Title Overlay */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <motion.h1
                  className="text-4xl font-bold mb-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {service.title}
                </motion.h1>
                <div className="flex flex-wrap items-center gap-4 text-lg">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {service.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {service.teamSize || "2 Professionals"}
                  </span>
                  <span className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full text-sm">
                    <Sparkles className="h-3 w-3" />
                    Deep Cleaning
                  </span>
                </div>
              </div>
            </motion.section>

            {/* 📝 Description & Features */}
            <motion.section
              className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-blue-600" />
                Service Overview
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg mb-8">
                {service.description || "Professional cleaning service designed to transform your space into a spotless, hygienic environment. Our expert team uses eco-friendly products and advanced techniques to deliver exceptional results."}
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Included Features */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    What's Included
                  </h3>
                  <ul className="space-y-3">
                    {service.features.map((feature, index) => (
                      <motion.li
                        key={index}
                        className="flex items-center gap-3 text-gray-700 bg-green-50 p-3 rounded-lg"
                        whileHover={{ x: 5 }}
                      >
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Service Benefits */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Award className="h-5 w-5 text-blue-500" />
                    Key Benefits
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Eco-friendly cleaning products",
                      "Trained & background-checked staff",
                      "100% satisfaction guarantee",
                      "Flexible scheduling",
                      "All equipment provided",
                      "Post-service quality check"
                    ].map((benefit, index) => (
                      <motion.li
                        key={index}
                        className="flex items-center gap-3 text-gray-700 bg-blue-50 p-3 rounded-lg"
                        whileHover={{ x: 5 }}
                      >
                        <Zap className="h-4 w-4 text-blue-500 flex-shrink-0" />
                        {benefit}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* 🛠 Process & Requirements */}
            <motion.section
              className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">How It Works</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    icon: <Calendar className="h-8 w-8 text-white" />,
                    title: "Schedule",
                    desc: "Choose your preferred date and time slot",
                    step: "1"
                  },
                  {
                    icon: <Users className="h-8 w-8 text-white" />,
                    title: "We Clean",
                    desc: "Our team arrives with all equipment",
                    step: "2"
                  },
                  {
                    icon: <CheckCircle className="h-8 w-8 text-white" />,
                    title: "Enjoy",
                    desc: "Inspect and enjoy your clean space",
                    step: "3"
                  }
                ].map((step, index) => (
                  <motion.div
                    key={index}
                    className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border border-blue-100"
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4">
                      {step.icon}
                    </div>
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-3">
                      {step.step}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm">{step.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <motion.div
              className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-200 sticky top-24"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              {/* Pricing */}
              <div className="text-center mb-6">
                {service.discount && (
                  <div className="flex justify-center items-center gap-2 mb-2">
                    <span className="text-gray-500 line-through text-lg">
                      ₹{Math.round(service.price / (1 - service.discount / 100))}
                    </span>
                    <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-sm font-semibold">
                      Save {service.discount}%
                    </span>
                  </div>
                )}
                <div className="text-4xl font-bold text-gray-900 mb-1">₹{service.price}</div>
                <div className="text-gray-600">per session</div>
              </div>

              {/* Booking Form */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Calendar className="h-4 w-4 inline mr-1" />
                    Select Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Clock4 className="h-4 w-4 inline mr-1" />
                    Select Time
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  >
                    <option value="">Choose time slot</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Book Now Button */}
              <motion.button
                onClick={handleBookNow}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(59, 175, 218, 0.4)" }}
                whileTap={{ scale: 0.98 }}
              >
                <Calendar className="h-5 w-5" />
                Book Now
              </motion.button>

              {/* Quick Actions */}
              <div className="flex gap-3 mt-4">
                <motion.button
                  className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat
                </motion.button>
                <motion.button
                  className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Phone className="h-4 w-4" />
                  Call
                </motion.button>
              </div>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
                {[
                  { icon: Shield, text: "100% Secure Booking" },
                  { icon: CheckCircle, text: "Verified Professionals" },
                  { icon: Recycle, text: "Eco-Friendly Products" },
                  { icon: Clock, text: "On-Time Guarantee" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-sm text-gray-600">
                    <item.icon className="h-4 w-4 text-green-500" />
                    {item.text}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* 📞 Support Section */}
        <motion.section
          className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-8 text-white mt-8 text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-2xl font-bold mb-4">Need Help Choosing?</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Our cleaning experts are here to help you select the perfect service for your needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-gray-50 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle className="h-5 w-5" />
              Chat with Expert
            </motion.button>
            <div className="flex items-center gap-2 text-blue-100">
              <Phone className="h-5 w-5" />
              <span className="font-semibold">+91 98765 43210</span>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default HouseKeepingDetails;