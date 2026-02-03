import React from 'react';
import { BoxIcon } from 'lucide-react';
type ProcessStepProps = {
  icon: BoxIcon;
  number: number;
  title: string;
  description: string;
  isLast?: boolean;
};
export function ProcessStep({
  icon: Icon,
  number,
  title,
  description,
  isLast
}: ProcessStepProps) {
  return (
    <div className="relative flex flex-col items-center text-center">
      {/* Connector Line */}
      {!isLast &&
      <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-blue-900 to-blue-700 -z-10" />
      }

      {/* Icon Circle */}
      <div className="w-24 h-24 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mb-6 shadow-lg relative z-10">
        <Icon className="w-12 h-12 text-white" />
      </div>

      {/* Step Number */}
      <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center mb-4 shadow-md">
        <span className="text-white font-bold text-lg">{number}</span>
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed max-w-xs">{description}</p>
    </div>);

}