// src/components/TestimonialSection.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const TestimonialSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) =>
      prev === testimonialsData.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) =>
      prev === 0 ? testimonialsData.length - 1 : prev - 1
    );
  };

  const testimonialsData = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Home Owner",
      location: "Mumbai",
      rating: 5,
      content:
        "Professional and punctual team. Loved the eco-friendly cleaning approach! My apartment has never been cleaner. They paid attention to every detail.",
      avatar: "PS",
      color: "from-purple-500 to-pink-500",
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1548&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "Ravi Patel",
      role: "Office Manager",
      location: "Delhi",
      rating: 5,
      content:
        "They handled everything perfectly, from deep cleaning to sanitization. Excellent work! Our office space looks brand new. Highly recommended!",
      avatar: "RP",
      color: "from-blue-500 to-cyan-400",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "Ananya Gupta",
      role: "Working Professional",
      location: "Bangalore",
      rating: 5,
      content:
        "The team was incredibly thorough and professional. They accommodated my special requests and focused on specific areas I needed extra attention.",
      avatar: "AG",
      color: "from-green-500 to-emerald-400",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      name: "Sameer Joshi",
      role: "Restaurant Owner",
      location: "Pune",
      rating: 5,
      content:
        "Outstanding commercial cleaning service! They understand the hygiene standards required for food businesses. Reliable and efficient.",
      avatar: "SJ",
      color: "from-orange-500 to-yellow-400",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      name: "Neha Kapoor",
      role: "Mother of Two",
      location: "Hyderabad",
      rating: 5,
      content:
        "As a mother, I was concerned about chemical cleaning products. Spaceswala's eco-friendly approach gave me peace of mind. The kids can play safely!",
      avatar: "NK",
      color: "from-red-500 to-pink-400",
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const gradientTextClass =
    "text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600";

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
        >
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full mb-4 shadow-sm">
            <Quote className="h-4 w-4 text-indigo-600" />
            <span className={`font-semibold text-sm ${gradientTextClass}`}>
              TESTIMONIALS
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">
            What Our{" "}
            <span className={`font-light ${gradientTextClass}`}>Customers</span>{" "}
            Say
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers
            have to say about our services.
          </p>
        </motion.div>

        {/* Testimonial Slider */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Fixed-size Testimonial Image */}
              <div className="relative h-80 lg:h-[450px] overflow-hidden">
                <img
                  src={testimonialsData[currentTestimonial].image}
                  alt={testimonialsData[currentTestimonial].name}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-6 text-white">
                  <div
                    className={`w-16 h-16 rounded-full bg-gradient-to-r ${testimonialsData[currentTestimonial].color} flex items-center justify-center text-white font-bold text-xl mb-2`}
                  >
                    {testimonialsData[currentTestimonial].avatar}
                  </div>
                  <h3 className="text-xl font-bold">
                    {testimonialsData[currentTestimonial].name}
                  </h3>
                  <p className="text-indigo-200">
                    {testimonialsData[currentTestimonial].role} •{" "}
                    {testimonialsData[currentTestimonial].location}
                  </p>
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(testimonialsData[currentTestimonial].rating)].map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    )
                  )}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTestimonial}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Quote className="h-8 w-8 text-indigo-200 mb-4" />
                    <p className="text-gray-700 text-lg leading-relaxed mb-6">
                      "{testimonialsData[currentTestimonial].content}"
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation Dots */}
                <div className="flex items-center justify-center gap-2 mt-6">
                  {testimonialsData.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        index === currentTestimonial
                          ? "bg-indigo-600 w-8"
                          : "bg-gray-300 hover:bg-gray-400"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-indigo-50 transition-colors z-10"
          >
            <ChevronLeft className="h-6 w-6 text-indigo-600" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-indigo-50 transition-colors z-10"
          >
            <ChevronRight className="h-6 w-6 text-indigo-600" />
          </button>
        </div>

        {/* Additional Testimonial Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
        >
          {testimonialsData.slice(0, 3).map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-r ${testimonial.color} flex items-center justify-center text-white font-bold flex-shrink-0`}
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                "{testimonial.content.substring(0, 120)}..."
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSection;
