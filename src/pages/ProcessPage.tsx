import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { ProcessStep } from '../components/ProcessStep';
import {
  Search,
  FileText,
  Settings,
  GraduationCap,
  ClipboardCheck,
  Award,
  TrendingUp } from
'lucide-react';
const processSteps = [
{
  icon: Search,
  number: 1,
  title: 'Initial Consultation',
  description:
  'Understanding your organization, objectives, and specific ISO certification requirements'
},
{
  icon: FileText,
  number: 2,
  title: 'Gap Analysis',
  description:
  'Comprehensive assessment of current systems against ISO standard requirements'
},
{
  icon: Settings,
  number: 3,
  title: 'System & Documentation Development',
  description:
  'Creating management system framework, procedures, and required documentation'
},
{
  icon: GraduationCap,
  number: 4,
  title: 'Training & Implementation',
  description:
  'Team training and practical implementation of the management system'
},
{
  icon: ClipboardCheck,
  number: 5,
  title: 'Internal Audit & Management Review',
  description:
  'Conducting internal audits and management review to ensure system effectiveness'
},
{
  icon: Award,
  number: 6,
  title: 'External Certification Audit Support',
  description:
  'Coordination with certification body and support during external audit'
},
{
  icon: TrendingUp,
  number: 7,
  title: 'Post-Certification Support',
  description:
  'Ongoing support for system maintenance and continuous improvement'
}];

const timeline = [
{
  phase: 'Consultation & Gap Analysis',
  duration: '1-2 weeks'
},
{
  phase: 'System Development',
  duration: '4-6 weeks'
},
{
  phase: 'Training & Implementation',
  duration: '3-4 weeks'
},
{
  phase: 'Internal Audit & Review',
  duration: '2-3 weeks'
},
{
  phase: 'Certification Audit',
  duration: '1-2 weeks'
}];

export function ProcessPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                ISO Certification Process
              </h1>
              <p className="text-2xl text-blue-100 leading-relaxed">
                A clear, structured approach to achieving ISO certification with
                expert guidance at every step
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Seven-Step Journey to Certification
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our proven methodology ensures efficient implementation and
                successful certification
              </p>
            </div>
          </ScrollReveal>

          {/* Desktop Timeline */}
          <div className="hidden lg:block mb-20">
            <div className="grid grid-cols-7 gap-4">
              {processSteps.map((step, index) =>
              <ScrollReveal key={step.number} delay={index * 0.1}>
                  <ProcessStep
                  {...step}
                  isLast={index === processSteps.length - 1} />

                </ScrollReveal>
              )}
            </div>
          </div>

          {/* Mobile/Tablet Timeline */}
          <div className="lg:hidden space-y-12">
            {processSteps.map((step, index) =>
            <ScrollReveal key={step.number} delay={index * 0.1}>
                <div className="relative">
                  {/* Connector Line */}
                  {index < processSteps.length - 1 &&
                <div className="absolute left-12 top-24 bottom-0 w-0.5 bg-gradient-to-b from-blue-900 to-blue-700 -z-10" />
                }

                  <div className="flex gap-6">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className="w-24 h-24 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center shadow-lg">
                        <step.icon className="w-12 h-12 text-white" />
                      </div>
                      <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center mt-4 shadow-md">
                        <span className="text-white font-bold text-lg">
                          {step.number}
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 pt-6">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* Detailed Steps */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                What to Expect at Each Stage
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Detailed breakdown of activities and deliverables
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-8">
            {/* Step 1 */}
            <ScrollReveal delay={0.1}>
              <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Search className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-4 py-1 bg-orange-600 text-white font-bold rounded-full text-sm">
                        Step 1
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900">
                        Initial Consultation
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      We begin with a comprehensive discussion to understand
                      your organization's structure, operations, and specific
                      ISO certification goals.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Review organizational context and objectives
                        </span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Identify applicable ISO standards and requirements
                        </span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Establish project timeline and resource requirements
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Step 2 */}
            <ScrollReveal delay={0.15}>
              <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-4 py-1 bg-orange-600 text-white font-bold rounded-full text-sm">
                        Step 2
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900">
                        Gap Analysis
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Thorough assessment of your current systems, processes,
                      and documentation against ISO standard requirements.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Evaluate existing management systems and procedures
                        </span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Identify gaps and areas requiring development
                        </span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Provide detailed gap analysis report with
                          recommendations
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Step 3 */}
            <ScrollReveal delay={0.2}>
              <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Settings className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-4 py-1 bg-orange-600 text-white font-bold rounded-full text-sm">
                        Step 3
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900">
                        System & Documentation Development
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Creation of comprehensive management system framework and
                      all required documentation.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Develop management system manual and procedures
                        </span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Create work instructions, forms, and records
                        </span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Establish processes for risk management and compliance
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Additional steps continue with same pattern... */}
            <ScrollReveal delay={0.25}>
              <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-4 py-1 bg-orange-600 text-white font-bold rounded-full text-sm">
                        Step 4
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900">
                        Training & Implementation
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Comprehensive training for your team and practical
                      implementation of the management system.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>ISO awareness training for all employees</span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Detailed training for process owners and key personnel
                        </span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Support during system rollout and initial operation
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl flex items-center justify-center flex-shrink-0">
                    <ClipboardCheck className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-4 py-1 bg-orange-600 text-white font-bold rounded-full text-sm">
                        Step 5
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900">
                        Internal Audit & Management Review
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Verification of system effectiveness through internal
                      audits and management review.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>Conduct comprehensive internal audits</span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>Facilitate management review meeting</span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Address findings and implement corrective actions
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.35}>
              <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-4 py-1 bg-orange-600 text-white font-bold rounded-full text-sm">
                        Step 6
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900">
                        External Certification Audit Support
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Full support during the certification body's external
                      audit process.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Coordinate with certification body for audit
                          scheduling
                        </span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Prepare organization for Stage 1 and Stage 2 audits
                        </span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Support during audit and assist with finding closure
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-4 py-1 bg-orange-600 text-white font-bold rounded-full text-sm">
                        Step 7
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900">
                        Post-Certification Support
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Ongoing support to maintain certification and drive
                      continuous improvement.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>
                          Assistance with surveillance audit preparation
                        </span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>Support for system maintenance and updates</span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>Continuous improvement recommendations</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Typical Project Timeline
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Average duration for each phase (may vary based on organization
                size and complexity)
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 md:p-12 border border-blue-200">
                <div className="space-y-6">
                  {timeline.map((item, index) =>
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">

                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold">
                          {index + 1}
                        </div>
                        <span className="font-semibold text-gray-900">
                          {item.phase}
                        </span>
                      </div>
                      <span className="px-4 py-2 bg-orange-100 text-orange-800 font-semibold rounded-full text-sm">
                        {item.duration}
                      </span>
                    </div>
                  )}
                </div>
                <div className="mt-8 p-4 bg-blue-900 rounded-lg text-white text-center">
                  <p className="font-semibold text-lg">
                    Total Average Duration: 12-16 weeks
                  </p>
                  <p className="text-sm text-blue-200 mt-2">
                    From initial consultation to certification
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Ready to Begin Your Certification Journey?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Let's discuss your ISO certification goals and create a customized
              implementation plan for your organization.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-all shadow-lg hover:shadow-xl">

              Schedule Free Consultation
            </a>
          </ScrollReveal>
        </div>
      </section>
    </div>);

}