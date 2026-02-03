import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
const quickLinks = [
{
  name: 'Home',
  path: '/'
},
{
  name: 'About Us',
  path: '/about'
},
{
  name: 'Services',
  path: '/services'
},
{
  name: 'Process',
  path: '/process'
},
{
  name: 'Why Choose Us',
  path: '/why-choose-us'
},
{
  name: 'Contact',
  path: '/contact'
}];

const services = [
'ISO 45001 Consultancy',
'ISO 9001 Consultancy',
'ISO 14001 Consultancy',
'EHS Management Systems',
'Training & Audits',
'Performance Dashboards'];

const certifications = [
'ISO 45001 - OH&S',
'ISO 9001 - Quality',
'ISO 14001 - Environmental',
'ISO 22000 - Food Safety'];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">IE</span>
              </div>
              <div>
                <div className="font-bold text-white text-lg leading-tight">
                  ISO & EHS
                </div>
                <div className="text-xs text-gray-400">
                  Consultancy Services
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Professional ISO Management System and EHS consultancy services
              with over 10 years of experience.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:primeq008@gmail.com"
                className="flex items-center gap-2 text-sm hover:text-white transition-colors">

                <Mail className="w-4 h-4" />
                primeq008@gmail.com
              </a>
              <a
                href="tel:+71-0647364"
                className="flex items-center gap-2 text-sm hover:text-white transition-colors">

                <Phone className="w-4 h-4" />
                +94 (71) 0647364
              </a>
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Professional Services Available Nationwide</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) =>
              <li key={link.path}>
                  <Link
                  to={link.path}
                  className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block">

                    {link.name}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) =>
              <li key={service} className="text-sm">
                  {service}
                </li>
              )}
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              Certifications
            </h3>
            <ul className="space-y-3 mb-6">
              {certifications.map((cert) =>
              <li key={cert} className="text-sm">
                  {cert}
                </li>
              )}
            </ul>
            <div className="pt-6 border-t border-gray-800">
              <p className="text-xs text-gray-400 mb-2">
                Certification Bodies:
              </p>
              <p className="text-sm">SLSI | DNV | Control Union</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2024 ISO & EHS Consultancy Services. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-sm text-gray-400 hover:text-white transition-colors">

                Privacy Policy
              </a>
              <a
                href="#"
                className="text-sm text-gray-400 hover:text-white transition-colors">

                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>);

}