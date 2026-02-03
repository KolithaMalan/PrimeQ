import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { ContactForm } from '../components/ContactForm';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
export function ContactPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Get in Touch
              </h1>
              <p className="text-2xl text-blue-100 leading-relaxed">
                Ready to start your ISO certification journey and EHS Consultation?  We're here to help. Reach out for a free consultation.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Free Consultation CTA */}
      <section className="py-16 bg-gradient-to-br from-green-700 to-green-600">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Schedule a Free Initial Consultation
              </h2>
              <p className="text-xl text-green-100 max-w-3xl mx-auto mb-6">
                No obligation. No pressure. Just expert guidance to help you
                understand your ISO certification options and requirements.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-lg">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>30-minute consultation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>•</span>
                  <span>Completely free</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>•</span>
                  <span>No commitment required</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Form & Details */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <ScrollReveal>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Send Us a Message
                </h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Fill out the form below and we'll get back to you within 24
                  hours. Please provide as much detail as possible about your
                  requirements.
                </p>
                <ContactForm />
              </div>
            </ScrollReveal>

            {/* Contact Information */}
            <ScrollReveal delay={0.2}>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Contact Information
                </h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Prefer to reach out directly? Use any of the methods below to
                  get in touch with us.
                </p>

                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="w-12 h-12 bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        Email
                      </h3>
                      <a
                        href="mailto:primeq008@gmail.com"
                        className="text-blue-900 hover:text-blue-700 transition-colors">

                        primeq008@gmail.com
                      </a>
                      <p className="text-sm text-gray-600 mt-1">
                        We typically respond within 24 hours
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        Phone
                      </h3>
                      <a
                        href="tel:+71-0647364"
                        className="text-blue-900 hover:text-blue-700 transition-colors">

                        +94 (71) 0647364
                      </a>
                      <p className="text-sm text-gray-600 mt-1">
                        Monday - Friday, 9:00 AM - 6:00 PM
                      </p>
                    </div>
                  </div>

                  {/* Service Areas */}
                  <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        Service Areas
                      </h3>
                      <p className="text-gray-700">
                        Professional consultancy services available nationwide
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        On-site and remote support options
                      </p>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="mt-8 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-900" />
                    Business Hours
                  </h3>
                  <div className="space-y-2 text-gray-700">
                    <div className="flex justify-between">
                      <span>Monday - Friday:</span>
                      <span className="font-medium">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday:</span>
                      <span className="font-medium">By Appointment</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday:</span>
                      <span className="font-medium">Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600">
                Quick answers to common questions about our services
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-6">
            <ScrollReveal delay={0.1}>
              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  How long does the ISO certification process take?
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Typically 12-16 weeks from initial consultation to
                  certification, depending on your organization's size and
                  complexity. We work efficiently to meet your timeline while
                  ensuring thorough implementation.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  What industries do you serve?
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  We have extensive experience across construction, power &
                  energy, manufacturing, food & beverage, logistics, and
                  environmental services. Our approach adapts to your industry's
                  specific requirements.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Do you provide post-certification support?
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Yes! We offer ongoing support for surveillance audits, system
                  maintenance, continuous improvement, and any questions that
                  arise after certification. We're committed to your long-term
                  success.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  What makes your consultancy different?
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Our practical, implementation-focused approach combines deep
                  technical expertise with real-world business understanding. We
                  create systems that work for your organization, not just meet
                  requirements on paper.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Let's Start the Conversation
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Whether you're just exploring ISO certification or ready to begin
              implementation, we're here to help. Reach out today for your free
              consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:primeq008@gmail.com"
                className="px-8 py-4 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-all shadow-lg hover:shadow-xl">

                Email Us Now
              </a>
              <a
                href="tel:+71-0647364"
                className="px-8 py-4 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition-all">

                Call Us Today
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>);

}