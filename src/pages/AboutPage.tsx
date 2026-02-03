import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { FeatureCard } from '../components/FeatureCard';
import {
  Shield,
  Target,
  TrendingUp,
  Users,
  Factory,
  Zap,
  Leaf,
  Utensils,
  Truck,
  Building2 } from
'lucide-react';
import { motion } from 'framer-motion';
const expertise = [
{
  icon: Shield,
  title: 'ISO System Implementation',
  description:
  'Complete support for ISO 45001, 9001, 14001, and 22000 certification processes'
},
{
  icon: Users,
  title: 'OH&S Consultancy & Training',
  description:
  'Occupational Health & Safety management systems and professional training programs'
},
{
  icon: Target,
  title: 'Risk-Based Management',
  description:
  'Practical risk assessment, HIRA development, and control program implementation'
},
{
  icon: TrendingUp,
  title: 'Performance Improvement',
  description:
  'Business KPIs, EHS dashboards, and continuous improvement support'
}];

const philosophy = [
{
  icon: Shield,
  title: 'Practical Compliance',
  description:
  'Real-world solutions that meet regulatory requirements while supporting business operations'
},
{
  icon: Target,
  title: 'Risk-Based Thinking',
  description:
  'Proactive identification and management of risks and opportunities'
},
{
  icon: TrendingUp,
  title: 'Continuous Improvement',
  description: 'Building systems that evolve and strengthen over time'
}];

const industries = [
{
  icon: Building2,
  name: 'Construction',
  description:
  'Safety management and ISO certification for construction projects',
  image:
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=400&fit=crop&q=80'
},
{
  icon: Zap,
  name: 'Power & Energy',
  description:
  'EHS systems for power generation and energy sector operations',
  image:
  'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=400&fit=crop&q=80'
},
{
  icon: Factory,
  name: 'Manufacturing',
  description: 'Quality and safety management for manufacturing facilities',
  image:
  'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=600&h=400&fit=crop&q=80'
},
{
  icon: Utensils,
  name: 'Food & Beverage',
  description: 'Food safety management and ISO 22000 certification',
  image:
  'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&h=400&fit=crop&q=80'
},
{
  icon: Truck,
  name: 'Logistics',
  description: 'Transportation safety and quality management systems',
  image:
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop&q=80'
},
{
  icon: Leaf,
  name: 'Environmental Services',
  description: 'Environmental management and ISO 14001 implementation',
  image:
  'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop&q=80'
}];

export function AboutPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=1080&fit=crop&q=80"
            alt="Professional consultation"
            className="w-full h-full object-cover" />

        </div>

        {/* Animated Pattern */}
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
          style={{
            backgroundImage:
            'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '50px 50px'
          }} />


        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <ScrollReveal>
            <motion.div
              className="max-w-4xl"
              initial={{
                opacity: 0,
                y: 30
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.8
              }}>

              <h1 className="text-5xl md:text-7xl font-bold mb-6">About Us</h1>
              <p className="text-2xl md:text-3xl text-blue-100 mb-8 leading-relaxed">
                Experienced ISO & EHS Consultant with Over 10 Years of
                Professional Excellence
              </p>
              <p className="text-xl text-blue-200 leading-relaxed">
                We specialize in Environmental, Health & Safety Management
                Systems, helping organizations achieve ISO certification and
                build robust EHS programs that protect people, enhance
                performance, and ensure compliance.
              </p>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>

      {/* Professional Profile */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div>
                <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 bg-clip-text text-transparent mb-8">
                  Professional Profile
                </h2>
                <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                  <p>
                    With over a decade of hands-on experience in ISO management
                    systems and Environmental, Health & Safety (EHS)
                    consultancy, we bring practical expertise to every
                    engagement.
                  </p>
                  <p>
                    Our approach combines deep technical knowledge with a
                    practical understanding of business operations, ensuring
                    that management systems not only meet certification
                    requirements but also deliver real value to your
                    organization.
                  </p>
                  <p>
                    We've successfully guided organizations across multiple
                    industries through ISO certification processes, developed
                    comprehensive EHS programs, and delivered training that
                    empowers teams to maintain excellence.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <motion.div
                className="relative rounded-3xl overflow-hidden shadow-2xl"
                whileHover={{
                  scale: 1.02
                }}
                transition={{
                  duration: 0.3
                }}>

                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=1000&fit=crop&q=80"
                  alt="Professional consultant"
                  className="w-full h-full object-cover" />

                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent" />
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Core Expertise */}
      <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 bg-clip-text text-transparent mb-6">
                Core Expertise
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive capabilities across ISO standards and EHS
                management
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {expertise.map((item, index) =>
            <ScrollReveal key={item.title} delay={index * 0.15} duration={1}>
                <motion.div
                whileHover={{
                  scale: 1.03
                }}
                transition={{
                  duration: 0.3
                }}>

                  <FeatureCard {...item} />
                </motion.div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* Professional Philosophy */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 bg-clip-text text-transparent mb-6">
                Our Professional Philosophy
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Guiding principles that shape our approach to every engagement
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {philosophy.map((item, index) =>
            <ScrollReveal key={item.title} delay={index * 0.15} duration={1}>
                <motion.div
                whileHover={{
                  scale: 1.05,
                  y: -5
                }}
                transition={{
                  duration: 0.3
                }}>

                  <FeatureCard {...item} />
                </motion.div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
          style={{
            backgroundImage:
            'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '50px 50px'
          }} />


        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold mb-6">
                Industries We Serve
              </h2>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                Proven experience across diverse sectors and organizational
                types
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) =>
            <ScrollReveal
              key={industry.name}
              delay={index * 0.1}
              duration={1}>

                <motion.div
                whileHover={{
                  scale: 1.05,
                  y: -8
                }}
                transition={{
                  duration: 0.3
                }}
                className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 shadow-2xl group">

                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                    src={industry.image}
                    alt={industry.name}
                    className="w-full h-full object-cover"
                    whileHover={{
                      scale: 1.1
                    }}
                    transition={{
                      duration: 0.6
                    }} />

                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent" />
                  </div>
                  <div className="p-8">
                    <motion.div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <industry.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-3">{industry.name}</h3>
                    <p className="text-blue-100 leading-relaxed">
                      {industry.description}
                    </p>
                  </div>
                </motion.div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal>
            <motion.div
              initial={{
                opacity: 0,
                y: 30
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 0.8
              }}>

              <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 bg-clip-text text-transparent mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                Let's discuss how we can help your organization achieve ISO
                certification and build effective EHS management systems.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="/contact"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                  }}
                  whileTap={{
                    scale: 0.98
                  }}
                  className="px-10 py-5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-xl shadow-2xl transition-all text-lg">

                  Schedule Consultation
                </motion.a>
                <motion.a
                  href="/services"
                  whileHover={{
                    scale: 1.05
                  }}
                  whileTap={{
                    scale: 0.98
                  }}
                  className="px-10 py-5 bg-gray-100 text-gray-900 font-bold rounded-xl hover:bg-gray-200 transition-all text-lg">

                  Explore Services
                </motion.a>
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>
    </div>);

}