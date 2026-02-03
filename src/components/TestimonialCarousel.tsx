import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';
type Testimonial = {
  quote: string;
  author: string;
  organization: string;
  role: string;
};
const testimonials: Testimonial[] = [
{
  quote:
  'The ISO 45001 implementation was seamless and efficient. Their practical approach made the entire certification process straightforward and stress-free.',
  author: 'Sarah Johnson',
  organization: 'ABC Construction Ltd',
  role: 'Safety Manager'
},
{
  quote:
  'Outstanding consultancy service! They helped us achieve ISO 9001 certification in record time while ensuring our team fully understood the quality management principles.',
  author: 'Michael Chen',
  organization: 'Tech Manufacturing Inc',
  role: 'Operations Director'
},
{
  quote:
  'Their EHS expertise transformed our safety culture. The documentation was auditor-friendly and the training sessions were highly practical and engaging.',
  author: 'Emma Williams',
  organization: 'Energy Solutions Group',
  role: 'HSE Coordinator'
}];

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="relative max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -20
          }}
          transition={{
            duration: 0.6
          }}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12">

          <Quote className="w-12 h-12 text-orange-600 mb-6" />

          <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed italic">
            "{testimonials[currentIndex].quote}"
          </p>

          <div className="flex items-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center text-white text-xl font-bold mr-4">
              {testimonials[currentIndex].author.
              split(' ').
              map((n) => n[0]).
              join('')}
            </div>
            <div>
              <p className="font-bold text-gray-900 text-lg">
                {testimonials[currentIndex].author}
              </p>
              <p className="text-gray-600">{testimonials[currentIndex].role}</p>
              <p className="text-gray-500 text-sm">
                {testimonials[currentIndex].organization}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Indicators */}
      <div className="flex justify-center gap-2 mt-6">
        {testimonials.map((_, index) =>
        <button
          key={index}
          onClick={() => setCurrentIndex(index)}
          className={`w-2.5 h-2.5 rounded-full transition-all ${index === currentIndex ? 'bg-orange-600 w-8' : 'bg-gray-300 hover:bg-gray-400'}`}
          aria-label={`Go to testimonial ${index + 1}`} />

        )}
      </div>
    </div>);

}