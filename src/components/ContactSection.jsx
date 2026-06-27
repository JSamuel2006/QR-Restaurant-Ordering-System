import React from 'react';
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi';
import { FaInstagram, FaFacebookF, FaTwitter, FaWhatsapp } from 'react-icons/fa';

export default function ContactSection() {
  const contactDetails = [
    {
      icon: <FiPhone className="text-xl text-primary" />,
      title: "Call Us",
      value: "+91 98765 43210",
      description: "Direct line for bookings and support"
    },
    {
      icon: <FiMail className="text-xl text-primary" />,
      title: "Email Us",
      value: "hello@thegreenolive.com",
      description: "Queries, feedback & partnerships"
    },
    {
      icon: <FiMapPin className="text-xl text-primary" />,
      title: "Find Us",
      value: "12, Olive Greens Boulevard, JP Nagar",
      description: "Bengaluru, Karnataka 560078"
    },
    {
      icon: <FiClock className="text-xl text-primary" />,
      title: "Opening Hours",
      value: "11:00 AM - 11:00 PM",
      description: "Open every single day"
    }
  ];

  const socialLinks = [
    { icon: <FaInstagram />, href: "#", color: "hover:text-pink-600 hover:bg-pink-50" },
    { icon: <FaFacebookF />, href: "#", color: "hover:text-blue-600 hover:bg-blue-50" },
    { icon: <FaTwitter />, href: "#", color: "hover:text-sky-500 hover:bg-sky-50" },
    { icon: <FaWhatsapp />, href: "#", color: "hover:text-green-500 hover:bg-green-50" }
  ];

  return (
    <section id="contact" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-secondary uppercase tracking-widest">Connect</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mt-2">
            Get in Touch
          </h2>
          <p className="text-sm text-gray-500 mt-3.5">
            Have questions about group dining, caterings or special diets? Reach out to us or locate our nearest branch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {contactDetails.map((detail, idx) => (
              <div 
                key={idx} 
                className="bg-bg-light p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-150 flex items-center justify-center shadow-inner mb-4">
                  {detail.icon}
                </div>
                <div>
                  <h4 className="font-sans font-bold text-gray-900 text-sm mb-1">{detail.title}</h4>
                  <p className="text-sm font-bold text-primary mb-1.5">{detail.value}</p>
                  <p className="text-[11px] text-gray-400 font-semibold">{detail.description}</p>
                </div>
              </div>
            ))}

            {/* Social Links Card */}
            <div className="bg-bg-light p-6 rounded-2xl border border-gray-100 shadow-sm sm:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-sans font-bold text-gray-900 text-sm mb-1">Follow Us on Socials</h4>
                <p className="text-xs text-gray-400 font-medium">Get updates on discounts, menu additions, and chef specials!</p>
              </div>
              <div className="flex gap-3">
                {socialLinks.map((soc, idx) => (
                  <a
                    key={idx}
                    href={soc.href}
                    className={`w-10 h-10 rounded-xl bg-white border border-gray-200 text-gray-500 flex items-center justify-center transition-all duration-300 ${soc.color} shadow-sm cursor-pointer`}
                  >
                    {soc.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Maps Placeholder Card */}
          <div className="bg-bg-light rounded-3xl overflow-hidden border border-gray-100 shadow-sm p-3.5 flex flex-col min-h-[350px]">
            {/* Visual simulation of Google Maps */}
            <div className="relative flex-1 rounded-2xl overflow-hidden bg-gray-200 border border-gray-200">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&auto=format&fit=crop&q=80')` }}>
                <div className="absolute inset-0 bg-slate-900/10 backdrop-brightness-95"></div>
              </div>
              {/* Central Map Pin Pointer */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-12 h-12 bg-primary/20 rounded-full animate-ping"></div>
                  <div className="w-6 h-6 bg-primary border-4 border-white rounded-full shadow-lg flex items-center justify-center text-white">
                    <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                  </div>
                </div>
                <div className="bg-white/95 backdrop-blur px-3 py-1.5 rounded-xl shadow-lg mt-2 text-center text-[10px] font-bold text-gray-800 border border-gray-100">
                  📍 The Green Olive, JP Nagar
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
