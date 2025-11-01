import React, { useState, useEffect } from "react";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  
  { 
    quote: "Seamless process and a beautiful result. We saw the 3D model, and the final look was even better! Highly recommend their services.", 
    name: "Rohan S.",
    role: "Office Manager",
    rating: 5,
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=200&q=80"
  },
  { 
    quote: "The Spacewala team transformed our workspace beautifully while keeping it functional. Their design sense is impeccable.", 
    name: "Priya K.",
    role: "Interior Consultant",
    rating: 5,
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=200&q=80"
  },
  { 
    quote: "From consultation to execution, everything was smooth. They really understood our vision and made it come alive.", 
    name: "Arjun P.",
    role: "Architect",
    rating: 4,
    image: "https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?auto=format&fit=crop&w=200&q=80"
  }
];

const TestimonialsSection = () => {
  const [index, setIndex] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-yellow-900 text-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-light mb-4">What Our Clients Say</h2>
        <p className="text-xl text-gray-300 mb-12">
          Don't just take our word for it — hear from our satisfied clients.
        </p>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-8 shadow-2xl max-w-3xl mx-auto"
            >
              <div className="flex flex-col items-center">
                <img
                  src={testimonials[index].image}
                  alt={testimonials[index].name}
                  className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-yellow-500 shadow-lg"
                />
                <h4 className="font-semibold text-white text-lg">
                  {testimonials[index].name}
                </h4>
                <p className="text-yellow-400 text-sm mb-4">
                  {testimonials[index].role}
                </p>
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[index].rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-200 text-lg leading-relaxed italic max-w-2xl">
                  “{testimonials[index].quote}”
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-700 hover:bg-yellow-600 text-white p-3 rounded-full transition-all duration-300"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-700 hover:bg-yellow-600 text-white p-3 rounded-full transition-all duration-300"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-6 space-x-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === index ? "bg-yellow-400 scale-110" : "bg-gray-500"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
