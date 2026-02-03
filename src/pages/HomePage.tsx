import React from 'react';
import { HeroSlider } from '../components/HeroSlider';
import { ServiceCard } from '../components/ServiceCard';
import { FeatureCard } from '../components/FeatureCard';
import { TestimonialCarousel } from '../components/TestimonialCarousel';
import { CertificationLogos } from '../components/CertificationLogos';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  Shield,
  FileCheck,
  BarChart,
  GraduationCap,
  CheckCircle,
  Clock,
  Award,
  Users,
  Zap,
  Target } from
'lucide-react';
import { motion } from 'framer-motion';
const highlights = [
{
  icon: CheckCircle,
  title: 'End-to-End ISO Certification',
  description:
  'Complete consultancy support from gap analysis to successful certification'
},
{
  icon: Shield,
  title: 'Practical EHS Solutions',
  description:
  'Risk-based, real-world environmental, health & safety management systems'
},
{
  icon: Clock,
  title: 'Simplified & Fast Implementation',
  description:
  'Streamlined processes that save time while ensuring compliance'
},
{
  icon: Award,
  title: 'Proven Industry Experience',
  description:
  'Over 10 years serving construction, manufacturing, energy, and food sectors'
}];

const services = [
{
  icon: FileCheck,
  title: 'ISO Consultancy',
  description:
  'Expert guidance for ISO 45001, 9001, 14001, and 22000 certification',
  link: '/services',
  image:
  'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=600&fit=crop&q=80'
},
{
  icon: Shield,
  title: 'EHS & HSE Systems',
  description:
  'Comprehensive environmental, health, and safety management solutions',
  link: '/services',
  image:
  'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop&q=80'
},
{
  icon: GraduationCap,
  title: 'Training & Audits',
  description: 'Professional training programs and internal audit services',
  link: '/services',
  image:
  'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=600&fit=crop&q=80'
},
{
  icon: BarChart,
  title: 'Performance Dashboards',
  description: 'Business KPIs, EHS metrics, and visual analytics reporting',
  link: '/services',
  image:
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80'
}];

const whyChooseUsPreview = [
{
  icon: Users,
  title: '10+ Years Experience',
  description: 'Extensive hands-on expertise in ISO and EHS consultancy'
},
{
  icon: FileCheck,
  title: 'Practical Documentation',
  description: 'Auditor-friendly, easy-to-implement management systems'
},
{
  icon: Award,
  title: 'Reputed Certification Bodies',
  description: 'Experience working with SLSI, DNV, Control Union, and more'
},
{
  icon: Zap,
  title: 'Fast Service Delivery',
  description: 'Efficient processes that respect your timeline and budget'
},
{
  icon: Target,
  title: 'Cost-Effective Solutions',
  description: 'Maximum value with time-efficient, practical approaches'
},
{
  icon: CheckCircle,
  title: 'Clear Communication',
  description: 'Personalized consultancy with transparent, ongoing support'
}];

export function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Quick Highlights */}
      <section className="py-24 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <motion.div
                initial={{
                  scale: 0.9,
                  opacity: 0
                }}
                whileInView={{
                  scale: 1,
                  opacity: 1
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 0.6
                }}>

                <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 bg-clip-text text-transparent mb-6">
                  Why Partner With Us
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Professional ISO and EHS consultancy services designed for
                  your success
                </p>
              </motion.div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((highlight, index) =>
            <ScrollReveal
              key={highlight.title}
              delay={index * 0.15}
              duration={1}>

                <motion.div
                whileHover={{
                  scale: 1.05
                }}
                transition={{
                  duration: 0.3
                }}>

                  <FeatureCard {...highlight} />
                </motion.div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 bg-clip-text text-transparent mb-6">
                Our Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive ISO and EHS solutions tailored to your
                organization
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) =>
            <ScrollReveal
              key={service.title}
              delay={index * 0.15}
              duration={1}>

                <ServiceCard {...service} />
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 bg-clip-text text-transparent mb-6">
                Certifications & Trusted Partners
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Expertise across multiple ISO standards and certification bodies
              </p>
            </div>
          </ScrollReveal>

          <CertificationLogos />
        </div>
      </section>



      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 bg-clip-text text-transparent mb-6">
                Client Testimonials
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Hear from organizations we've helped achieve certification
                success
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <TestimonialCarousel />
          </ScrollReveal>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal>
            <motion.div
              className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-3xl p-12 md:p-20 shadow-2xl relative overflow-hidden"
              whileHover={{
                scale: 1.02
              }}
              transition={{
                duration: 0.3
              }}>

              {/* Animated Background */}
              <motion.div
                className="absolute inset-0 opacity-20"
                animate={{
                  backgroundPosition: ['0% 0%', '100% 100%']
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  repeatType: 'reverse'
                }}
                style={{
                  backgroundImage:
                  'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                  backgroundSize: '40px 40px'
                }} />


              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Schedule a Free Initial Consultation
                </h2>
                <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                  Let's discuss your ISO certification or EHS management needs.
                  Get expert guidance tailored to your organization.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.a
                    href="/contact"
                    whileHover={{
                      scale: 1.05,
                      boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                    }}
                    whileTap={{
                      scale: 0.98
                    }}
                    className="px-10 py-5 bg-white text-blue-700 font-bold rounded-xl shadow-2xl transition-all text-lg">

                    Request Consultation
                  </motion.a>
                  <motion.a
                    href="/services"
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: 'rgba(255,255,255,0.2)'
                    }}
                    whileTap={{
                      scale: 0.98
                    }}
                    className="px-10 py-5 bg-white/10 backdrop-blur-sm text-white font-bold rounded-xl border-2 border-white/50 transition-all text-lg">

                    View All Services
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>
    </div>);

}