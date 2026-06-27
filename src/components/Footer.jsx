import React from 'react';
import { FaLeaf, FaInstagram, FaFacebookF, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi';

export default function Footer({ currentTab, setCurrentTab }) {
  const handleLinkClick = (href) => {
    if (currentTab === 'chef') {
      setCurrentTab('customer');
      // Wait for tab switch to complete, then scroll
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          window.scrollTo({
            top: element.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      }, 100);
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-white border-t border-gray-150 pt-16 pb-8 text-gray-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Restaurant Info Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleLinkClick('#home')}>
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white shadow-md shadow-primary/10">
                <FaLeaf className="text-lg" />
              </div>
              <span className="font-sans font-bold text-lg text-gray-900 tracking-tight">
                The Green <span className="text-secondary">Olive</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-gray-400 font-medium max-w-sm">
              We serve fine-dining multi-cuisine gourmet dishes directly to your table. Experience a seamless and clean contactless QR-based dine-in ordering workflow.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-sans font-bold text-gray-900 text-sm mb-4 tracking-wide uppercase">Quick Links</h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Menu', href: '#menu' },
                { label: 'About Us', href: '#about' },
                { label: 'Contact', href: '#contact' },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-primary hover:text-secondary hover:translate-x-1.5 transition-all duration-300 cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support Column */}
          <div>
            <h4 className="font-sans font-bold text-gray-900 text-sm mb-4 tracking-wide uppercase">Customer Support</h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              {[
                { label: 'FAQ & Help', href: '#' },
                { label: 'Privacy Policy', href: '#' },
                { label: 'Terms & Conditions', href: '#' },
                { label: 'Feedback Form', href: '#' },
              ].map((support, idx) => (
                <li key={idx}>
                  <a
                    href={support.href}
                    className="text-primary hover:text-secondary hover:translate-x-1.5 transition-all duration-300 inline-block"
                  >
                    {support.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="space-y-3">
            <h4 className="font-sans font-bold text-gray-900 text-sm mb-4 tracking-wide uppercase">Contact Us</h4>
            <ul className="space-y-3 text-xs font-medium text-gray-500">
              <li className="flex items-start gap-2">
                <FiPhone className="text-primary mt-0.5" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2">
                <FiMail className="text-primary mt-0.5" />
                <span className="truncate">hello@thegreenolive.com</span>
              </li>
              <li className="flex items-start gap-2">
                <FiMapPin className="text-primary mt-0.5 flex-shrink-0" />
                <span>12, Olive Greens Boulevard, JP Nagar, Bengaluru, KA 560078</span>
              </li>
              <li className="flex items-start gap-2">
                <FiClock className="text-primary mt-0.5 flex-shrink-0" />
                <span>11:00 AM - 11:00 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-gray-150 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold text-gray-400">
          <p>© 2026 The Green Olive. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Designed with <span className="text-red-500 animate-pulse text-sm">❤️</span> for a seamless QR-based dine-in ordering experience.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-secondary transition-colors"><FaInstagram className="text-lg" /></a>
            <a href="#" className="hover:text-secondary transition-colors"><FaFacebookF className="text-base" /></a>
            <a href="#" className="hover:text-secondary transition-colors"><FaTwitter className="text-base" /></a>
            <a href="#" className="hover:text-secondary transition-colors"><FaWhatsapp className="text-lg" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
