import React, { useState, FormEvent } from 'react';
import { Send } from 'lucide-react';
type FormData = {
  name: string;
  organization: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};
type FormErrors = Partial<Record<keyof FormData, string>>;
export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    organization: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'>(
    'idle');
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.organization.trim()) {
      newErrors.organization = 'Organization is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    }
    if (!formData.service) {
      newErrors.service = 'Please select a service';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    setIsSubmitting(true);
    setSubmitStatus('idle');
    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setIsSubmitting(false);
      setSubmitStatus('success');
      // Reset form
      setFormData({
        name: '',
        organization: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }, 1500);
  };
  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined
      }));
    }
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-semibold text-gray-700 mb-2">

          Name *
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
          placeholder="Your full name" />

        {errors.name &&
        <p className="mt-1 text-sm text-red-600">{errors.name}</p>
        }
      </div>

      {/* Organization */}
      <div>
        <label
          htmlFor="organization"
          className="block text-sm font-semibold text-gray-700 mb-2">

          Organization *
        </label>
        <input
          type="text"
          id="organization"
          value={formData.organization}
          onChange={(e) => handleChange('organization', e.target.value)}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all ${errors.organization ? 'border-red-500' : 'border-gray-300'}`}
          placeholder="Your organization name" />

        {errors.organization &&
        <p className="mt-1 text-sm text-red-600">{errors.organization}</p>
        }
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-gray-700 mb-2">

            Email *
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="your@email.com" />

          {errors.email &&
          <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          }
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-gray-700 mb-2">

            Phone *
          </label>
          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="+1 (555) 000-0000" />

          {errors.phone &&
          <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
          }
        </div>
      </div>

      {/* Service Selection */}
      <div>
        <label
          htmlFor="service"
          className="block text-sm font-semibold text-gray-700 mb-2">

          Required Service *
        </label>
        <select
          id="service"
          value={formData.service}
          onChange={(e) => handleChange('service', e.target.value)}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all ${errors.service ? 'border-red-500' : 'border-gray-300'}`}>

          <option value="">Select a service</option>
          <option value="iso-consultancy">ISO Consultancy</option>
          <option value="ehs-services">EHS Services</option>
          <option value="training">Training & Capacity Building</option>
          <option value="audits">Audits & Certification Support</option>
          <option value="audits">Dashboard Update</option>
          <option value="other">Other</option>
        </select>
        {errors.service &&
        <p className="mt-1 text-sm text-red-600">{errors.service}</p>
        }
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-semibold text-gray-700 mb-2">

          Message *
        </label>
        <textarea
          id="message"
          value={formData.message}
          onChange={(e) => handleChange('message', e.target.value)}
          rows={6}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all resize-none ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
          placeholder="Tell us about your requirements..." />

        {errors.message &&
        <p className="mt-1 text-sm text-red-600">{errors.message}</p>
        }
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full px-8 py-4 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">

        {isSubmitting ?
        <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Sending...
          </> :

        <>
            <Send className="w-5 h-5" />
            Send Message
          </>
        }
      </button>

      {/* Success Message */}
      {submitStatus === 'success' &&
      <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
          <p className="font-semibold">Thank you for your message!</p>
          <p className="text-sm">We'll get back to you within 24 hours.</p>
        </div>
      }
    </form>);

}