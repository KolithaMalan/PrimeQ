import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
const certifications = [
{
  name: 'ISO 45001',
  subtitle: 'OH&S Management'
},
{
  name: 'ISO 9001',
  subtitle: 'Quality Management'
},
{
  name: 'ISO 14001',
  subtitle: 'Environmental Management'
},
{
  name: 'ISO 22000',
  subtitle: 'Food Safety Management'
}];

const certificationBodies = [
'SLSI',
'DNV',
'Control Union',
'International Bodies'];

export function CertificationLogos() {
  return (
    <div className="space-y-12">
      {/* ISO Standards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {certifications.map((cert, index) =>
        <motion.div
          key={cert.name}
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: index * 0.1,
            duration: 0.6
          }}
          className="bg-white rounded-xl shadow-md p-6 text-center border border-gray-100">

            <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-1">
              {cert.name}
            </h3>
            <p className="text-sm text-gray-600">{cert.subtitle}</p>
          </motion.div>
        )}
      </div>

      {/* Certification Bodies */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: true
        }}
        transition={{
          delay: 0.4,
          duration: 0.6
        }}
        className="text-center">

        <p className="text-gray-700 mb-4">
          <span className="font-semibold">
            Worked with reputed certification bodies:
          </span>
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {certificationBodies.map((body) =>
          <span
            key={body}
            className="px-6 py-2 bg-green-50 text-green-800 font-semibold rounded-full border border-green-200">

              {body}
            </span>
          )}
        </div>
      </motion.div>
    </div>);

}