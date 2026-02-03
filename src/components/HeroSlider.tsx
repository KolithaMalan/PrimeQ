import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
type Slide = {
  title: string;
  subtitle: string;
  description?: string;
  image: string;
};
const slides: Slide[] = [
{
  title: 'ISO Management System & EHS Consultancy Services',
  subtitle: 'ISO 45001 | ISO 9001 | ISO 14001 | ISO 22000',
  description: 'Over 10 Years of Professional Experience',
  image:
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=1080&fit=crop&q=80'
},
{
  title: 'Trusted by Leading Organizations',
  subtitle: 'Over 10 Years of Professional Experience',
  description: 'Delivering Excellence in ISO & EHS Consultancy',
  image:
  'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1920&h=1080&fit=crop&q=80'
},
{
  title: 'Simplified & Fast Certification Process',
  subtitle: 'Expert Guidance Every Step of the Way',
  description: 'From Gap Analysis to Certification Success',
  image:
  'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=1080&fit=crop&q=80'
}];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };
  return (
    <div className="relative w-full h-[650px] lg:h-[750px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{
            opacity: 0,
            scale: 1.1
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          exit={{
            opacity: 0,
            scale: 0.95
          }}
          transition={{
            duration: 1,
            ease: [0.43, 0.13, 0.23, 0.96]
          }}
          className="absolute inset-0">

          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].title}
              className="w-full h-full object-cover opacity-40" />

            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 via-blue-800/60 to-blue-900/70" />

            {/* Animated Pattern Overlay */}
            <motion.div
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 0.08
              }}
              transition={{
                delay: 0.3,
                duration: 0.8
              }}
              className="absolute inset-0"
              style={{
                backgroundImage:
                'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                backgroundSize: '50px 50px'
              }} />

          </div>

          {/* Content */}
          <div className="relative h-full flex items-center justify-center">
            <div className="max-w-5xl mx-auto px-4 text-center">
              <motion.div
                initial={{
                  y: 30,
                  opacity: 0
                }}
                animate={{
                  y: 0,
                  opacity: 1
                }}
                transition={{
                  delay: 0.2,
                  duration: 0.8,
                  ease: [0.43, 0.13, 0.23, 0.96]
                }}>

                <motion.h1
                  className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                  initial={{
                    y: 20,
                    opacity: 0
                  }}
                  animate={{
                    y: 0,
                    opacity: 1
                  }}
                  transition={{
                    delay: 0.3,
                    duration: 0.8
                  }}>

                  {slides[currentSlide].title}
                </motion.h1>
              </motion.div>

              <motion.p
                initial={{
                  y: 20,
                  opacity: 0
                }}
                animate={{
                  y: 0,
                  opacity: 1
                }}
                transition={{
                  delay: 0.5,
                  duration: 0.8
                }}
                className="text-xl md:text-2xl lg:text-3xl text-blue-100 mb-4 font-medium">

                {slides[currentSlide].subtitle}
              </motion.p>

              {slides[currentSlide].description &&
              <motion.p
                initial={{
                  y: 20,
                  opacity: 0
                }}
                animate={{
                  y: 0,
                  opacity: 1
                }}
                transition={{
                  delay: 0.6,
                  duration: 0.8
                }}
                className="text-lg md:text-xl text-blue-200 mb-10">

                  {slides[currentSlide].description}
                </motion.p>
              }

              <motion.div
                initial={{
                  y: 20,
                  opacity: 0
                }}
                animate={{
                  y: 0,
                  opacity: 1
                }}
                transition={{
                  delay: 0.7,
                  duration: 0.8
                }}
                className="flex flex-col sm:flex-row gap-4 justify-center">

                <motion.a
                  href="/contact"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                  }}
                  whileTap={{
                    scale: 0.98
                  }}
                  className="px-10 py-5 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-xl shadow-2xl transition-all text-lg">

                  Request a Consultation
                </motion.a>
                <motion.a
                  href="/contact"
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: 'rgba(255,255,255,0.2)'
                  }}
                  whileTap={{
                    scale: 0.98
                  }}
                  className="px-10 py-5 bg-white/10 backdrop-blur-sm text-white font-bold rounded-xl border-2 border-white/50 transition-all text-lg">

                  Contact Us
                </motion.a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center transition-all group z-10"
        aria-label="Previous slide">

        <ChevronLeft className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center transition-all group z-10"
        aria-label="Next slide">

        <ChevronRight className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-10">
        {slides.map((_, index) =>
        <motion.button
          key={index}
          onClick={() => setCurrentSlide(index)}
          whileHover={{
            scale: 1.2
          }}
          className={`h-3 rounded-full transition-all ${index === currentSlide ? 'bg-white w-12' : 'bg-white/50 hover:bg-white/75 w-3'}`}
          aria-label={`Go to slide ${index + 1}`} />

        )}
      </div>
    </div>);

}