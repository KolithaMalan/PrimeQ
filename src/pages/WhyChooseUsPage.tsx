import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { Link } from 'react-router-dom';
import {
  Users,
  FileCheck,
  Award,
  Zap,
  Target,
  CheckCircle,
  MessageCircle
} from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Over 10 Years of Hands-On Experience',
    description:
      'Extensive practical experience in ISO management systems and EHS consultancy across diverse industries. We bring proven expertise and real-world insights to every engagement.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: Zap,
    title: 'Simplified & Fast Service Delivery',
    description:
      'Streamlined processes that respect your timeline and budget. We focus on efficient implementation without compromising quality or compliance requirements.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: FileCheck,
    title: 'Practical, Auditor-Friendly Documentation',
    description:
      'Clear, concise documentation that meets ISO requirements while being easy to understand and implement. Our systems are designed for real-world usability.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: Award,
    title: 'Experience with Reputed Certification Bodies',
    description:
      'Proven track record working with SLSI, DNV, Control Union, and other international certification bodies. We understand what auditors look for and ensure your readiness.',
    image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
 {
  icon: Target,
  title: 'Cost-Effective & Time-Efficient Solutions',
  description:
    'Maximum value through practical approaches that save time and resources. We eliminate unnecessary complexity while ensuring full compliance and certification success.',
  image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
},
  {
    icon: CheckCircle,
    title: 'Strong Focus on Compliance & Business Improvement',
    description:
      'Systems that not only meet regulatory requirements but also drive operational excellence. We help you build management systems that add real business value.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: MessageCircle,
    title: 'Clear Communication & Personalized Approach',
    description:
      'Transparent, ongoing communication throughout the project. We tailor our consultancy to your specific needs, industry context, and organizational culture.',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

const differentiators = [
  {
    title: 'Practical Implementation Focus',
    description:
      'We prioritize real-world applicability over theoretical perfection. Our systems are designed to work in your actual operating environment.'
  },
  {
    title: 'Industry-Specific Expertise',
    description:
      'Deep understanding of requirements across construction, manufacturing, energy, food & beverage, and logistics sectors.'
  },
  {
    title: 'Comprehensive Support',
    description:
      "End-to-end guidance from initial consultation through certification and beyond. We're with you every step of the way."
  },
  {
    title: 'Training Excellence',
    description:
      'Professional training programs that empower your team to maintain and improve systems independently.'
  }
];

export function WhyChooseUsPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Why Choose Us
              </h1>
              <p className="text-2xl text-blue-100 leading-relaxed">
                Experience the difference of working with dedicated ISO and EHS
                professionals who combine technical expertise with practical
                business understanding
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Features with Images */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                What Sets Us Apart
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Seven key reasons organizations choose our consultancy services
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-16">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isEven = index % 2 === 0;

              return (
                <ScrollReveal key={feature.title} delay={0.1}>
                  <div
                    className={`flex flex-col ${
                      isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    } gap-8 lg:gap-12 items-center`}
                  >
                    {/* Image */}
                    <div className="w-full lg:w-1/2">
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                        <img
                          src={feature.image}
                          alt={feature.title}
                          className="w-full h-64 md:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent"></div>
                        <div className="absolute bottom-4 left-4">
                          <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg">
                            <Icon className="w-7 h-7 text-blue-900" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="w-full lg:w-1/2">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-4xl font-bold text-orange-500">
                          0{index + 1}
                        </span>
                        <div className="h-px bg-orange-300 flex-grow max-w-[60px]"></div>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                        {feature.title}
                      </h3>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Our Competitive Advantages
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Additional factors that make us the right choice for your ISO
                journey
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {differentiators.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.1}>
                <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100 hover:shadow-xl transition-shadow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Our Commitment to Your Success
                </h2>
                <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                  <p>
                    We understand that ISO certification and effective EHS management are not just about obtaining
                     certificates or meeting minimum compliance requirements. They are about building robust, 
                     practical management systems that protect your people, safeguard the environment, enhance
                      operational performance, and demonstrate your organization’s commitment to excellence.
                  </p>
                  <p>
                    Our consulting approach combines strong technical expertise with practical business insight. 
                    We support organizations with ISO management system documentation, implementation guidance, 
                    internal audits, and certification readiness, while also providing comprehensive EHS consultancy 
                    services tailored to your operational risks and business objectives. We don’t just help you meet 
                    standards—we help you build systems that work in real-world conditions and deliver measurable value.
                  </p>
                  <p>
                    With over a decade of experience in ISO consulting and EHS management across diverse industries, 
                    we understand what works and what doesn’t. We bring this hands-on knowledge to every engagement, 
                    helping you avoid common pitfalls, strengthen compliance, improve safety and e
                    nvironmental performance, and achieve sustainable certification success efficiently.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="bg-gradient-to-br from-green-700 to-green-600 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
                <h3 className="text-3xl font-bold mb-6">Our Promise to You</h3>
                <ul className="space-y-4">
                  {[
                    'Clear, honest communication at every stage',
                    'Practical solutions that fit your operations',
                    'Timely delivery within agreed schedules',
                    'Support that extends beyond certification',
                    'Value for money with no hidden costs'
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg
                          className="w-4 h-4 text-green-700"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Our Track Record
              </h2>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                Numbers that demonstrate our experience and success
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '10+', label: 'Years Experience' },
              { value: '50+', label: 'Successful Projects' },
              { value: '4', label: 'ISO Standards' },
              { value: '6+', label: 'Industries Served' }
            ].map((stat, index) => (
              <ScrollReveal key={stat.label} delay={index * 0.1}>
                <div className="text-center">
                  <div className="text-5xl md:text-6xl font-bold text-orange-400 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xl text-blue-100">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Experience the Difference
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join the organizations that have achieved ISO certification 
              success with our guidance or EHS training, awareness and Consultation 
              .Let's discuss how we can help you reach your goals .
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-all shadow-lg hover:shadow-xl"
              >
                Schedule Free Consultation
              </Link>
              <Link
                to="/process"
                className="px-8 py-4 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition-all"
              >
                View Our Process
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}