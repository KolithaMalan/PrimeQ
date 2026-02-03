import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  Shield,
  FileCheck,
  GraduationCap,
  ClipboardCheck,
  BarChart,
  FileText,
  Search,
  Settings,
  Target,
  Users,
  TrendingUp,
  Award } from
'lucide-react';
const isoStandards = [
{
  icon: Shield,
  standard: 'ISO 45001',
  title: 'Occupational Health & Safety',
  description:
  'Comprehensive OH&S management system implementation, risk assessment, and certification support for workplace safety excellence.'
},
{
  icon: Award,
  standard: 'ISO 9001',
  title: 'Quality Management',
  description:
  'Quality management system development, process optimization, and certification guidance for consistent product and service delivery.'
},
{
  icon: Target,
  standard: 'ISO 14001',
  title: 'Environmental Management',
  description:
  'Environmental management system implementation, compliance assessment, and certification support for sustainable operations.'
},
{
  icon: FileCheck,
  standard: 'ISO 22000',
  title: 'Food Safety Management',
  description:
  'Food safety management system development, HACCP integration, and certification support for food industry operations.'
}];

const scopeOfServices = [
'Comprehensive gap analysis against ISO requirements',
'Management system development and implementation',
'Complete documentation support (manuals, procedures, records)',
'Certification readiness assessment and preparation',
'Coordination with certification bodies',
'Post-certification support and continuous improvement'];

const ehsServices = [
{
  icon: Shield,
  title: 'Environmental & OH&S Management',
  description:
  'Consultancy for Implement Environmental & OH&S Management'
},
{
  icon: FileText,
  title: 'Legal Compliance Assessment',
  description: 'Assess applicable regulatory requirements and apply for the business processes '
},
{
  icon: Target,
  title: 'Risk Assessment & Control',
  description:
  'HIRA development, risk registers, and control program implementation'
},
{
  icon: Users,
  title: 'Contractor EHS Systems',
  description: 'Contractor safety management and compliance programs'
}];

const documentation = [
'Hazard Identification & Risk Assessment (HIRA)',
'Risk registers and control measures',
'Standard Operating Procedures (SOPs)',
'Method statements and safe work procedures',
'EHS checklists and inspection forms',
'ISO manuals, procedures, and work instructions',
'Management system records and templates'];

const training = [
{
  icon: GraduationCap,
  title: 'ISO Awareness & Implementation',
  description:
  'Comprehensive training on ISO standards and implementation requirements'
},
{
  icon: Shield,
  title: 'OH&S Training Programs',
  description:
  'Safety training, hazard recognition, and incident investigation'
},
{
  icon: ClipboardCheck,
  title: 'Internal Auditor Training',
  description:
  'ISO internal auditor certification and audit technique training'
},
{
  icon: Users,
  title: 'Customized Corporate Programs',
  description:
  "Tailored training solutions for your organization's specific needs"
}];

const auditServices = [
{
  icon: Search,
  title: 'Internal Audits',
  description: 'Comprehensive internal audit programs and execution'
},
{
  icon: Settings,
  title: 'Certification Body Coordination',
  description: 'Liaison with certification bodies and audit scheduling'
},
{
  icon: FileCheck,
  title: 'External Audit Preparation',
  description: 'Readiness assessment and audit preparation support'
},
{
  icon: TrendingUp,
  title: 'Continuous Improvement',
  description: 'Post-audit action plans and system enhancement'
}];

const performanceManagement = [
{
  icon: BarChart,
  title: 'Organizational KPIs',
  description: 'Business performance metrics and tracking systems'
},
{
  icon: TrendingUp,
  title: 'Business Dashboards',
  description: 'Executive dashboards for strategic decision-making'
},
{
  icon: Shield,
  title: 'EHS Dashboards',
  description: 'Safety performance metrics and incident tracking'
},
{
  icon: Target,
  title: 'Visual Analytics',
  description: 'Data visualization and performance reporting tools'
}];

export function ServicesPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-4xl">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Our Services
              </h1>
              <p className="text-2xl text-blue-100 leading-relaxed">
                Comprehensive ISO management system consultancy and EHS
                solutions designed to help your organization achieve
                certification and operational excellence.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ISO Management Systems */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                ISO Management System Consultancy
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Expert guidance for ISO certification across multiple standards
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {isoStandards.map((standard, index) =>
            <ScrollReveal key={standard.standard} delay={index * 0.1}>
                <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl flex items-center justify-center mb-6">
                    <standard.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="mb-4">
                    <span className="text-orange-600 font-bold text-lg">
                      {standard.standard}
                    </span>
                    <h3 className="text-2xl font-bold text-gray-900 mt-1">
                      {standard.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {standard.description}
                  </p>
                </div>
              </ScrollReveal>
            )}
          </div>

          <ScrollReveal delay={0.4}>
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 md:p-12 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Scope of ISO Services
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {scopeOfServices.map((service, index) =>
                <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24">

                        <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7" />

                      </svg>
                    </div>
                    <span className="text-gray-700">{service}</span>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* EHS Consultancy */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                EHS Consultancy Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive environmental, health, and safety management
                solutions
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ehsServices.map((service, index) =>
            <ScrollReveal key={service.title} delay={index * 0.1}>
                <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-700 to-green-600 rounded-lg flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* Documentation */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Documentation & System Development
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Complete documentation support for ISO and EHS management
                systems
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 md:p-12 border border-blue-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {documentation.map((doc, index) =>
                  <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">

                          <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7" />

                        </svg>
                      </div>
                      <span className="text-gray-800 font-medium">{doc}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Training */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Training & Capacity Building
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Professional training programs to empower your team
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {training.map((program, index) =>
            <ScrollReveal key={program.title} delay={index * 0.1}>
                <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-600 to-orange-500 rounded-lg flex items-center justify-center mb-6">
                    <program.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {program.description}
                  </p>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* Audits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Audits & Certification Support
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive audit services and certification guidance
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {auditServices.map((service, index) =>
            <ScrollReveal key={service.title} delay={index * 0.1}>
                <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-700 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* Performance Management */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Performance Management & Dashboards
              </h2>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                Data-driven insights for business and EHS performance
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {performanceManagement.map((service, index) =>
            <ScrollReveal key={service.title} delay={index * 0.1}>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center">
                  <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-3">{service.title}</h3>
                  <p className="text-blue-100 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Ready to Start Your ISO Journey?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Contact us today to discuss your specific requirements and learn
              how we can help your organization achieve certification success.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-all shadow-lg hover:shadow-xl">

              Request Consultation
            </a>
          </ScrollReveal>
        </div>
      </section>
    </div>);

}