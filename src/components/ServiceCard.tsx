import React from 'react';
import { motion } from 'framer-motion';
import { BoxIcon } from 'lucide-react';
type ServiceCardProps = {
  icon: BoxIcon;
  title: string;
  description: string;
  link?: string;
  image?: string;
};
export function ServiceCard({
  icon: Icon,
  title,
  description,
  link,
  image
}: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
      }}
      transition={{
        duration: 0.3,
        ease: [0.43, 0.13, 0.23, 0.96]
      }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 cursor-pointer group">

      {image &&
      <div className="relative h-48 overflow-hidden">
          <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          whileHover={{
            scale: 1.1
          }}
          transition={{
            duration: 0.6
          }} />

          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent" />
        </div>
      }

      <div className="p-8">
        <motion.div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-8 h-8 text-white" />
        </motion.div>

        <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>

        {link &&
        <a
          href={link}
          className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors group">

            Learn More
            <motion.svg
            className="w-5 h-5 ml-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            whileHover={{
              x: 5
            }}
            transition={{
              duration: 0.2
            }}>

              <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7" />

            </motion.svg>
          </a>
        }
      </div>
    </motion.div>);

}