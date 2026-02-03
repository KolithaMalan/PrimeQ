import React from 'react';
import { BoxIcon } from 'lucide-react';
type FeatureCardProps = {
  icon: BoxIcon;
  title: string;
  description: string;
};
export function FeatureCard({
  icon: Icon,
  title,
  description
}: FeatureCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
      <div className="w-16 h-16 bg-gradient-to-br from-green-700 to-green-600 rounded-xl flex items-center justify-center mb-6">
        <Icon className="w-8 h-8 text-white" />
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>);

}