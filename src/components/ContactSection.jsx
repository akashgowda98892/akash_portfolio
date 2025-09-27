/* eslint-disable no-unused-vars */

import { Mail, Phone, Linkedin, MessageCircle, ArrowRight } from 'lucide-react';
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function ContactSection() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "akashgowdadh98892@gmail.com",
      href: "mailto:akashgowdadh98892@gmail.com",
      color: "from-blue-500 to-cyan-500",
      description: "Drop me a line anytime"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 7026106180",
      href: "tel:+7026106180",
      color: "from-green-500 to-emerald-500",
      description: "Let's have a conversation"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/akash-gowda-dh",
      href: "https://www.linkedin.com/in/akash-gowda-dh-04a099223",
      color: "from-blue-600 to-blue-700",
      description: "Connect professionally"
    }
  ];

  return (
    <section className="py-24 sm:py-32" style={{ backgroundColor: '#101828' }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 mb-6">
            <MessageCircle className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">Get In Touch</span>
          </div>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6">
            Let's Work{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Together
            </span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Ready to bring your ideas to life? I'm here to help you build something amazing.
            Reach out through any of the channels below and let's start the conversation.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {contactInfo.map((contact, index) => {
            const IconComponent = contact.icon;
            return (
              <motion.div
                key={index}
                className="group relative bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800/50 hover:border-purple-500/30 transition-all duration-500 hover:transform hover:scale-105"
                style={{
                  boxShadow: '0 0 0 1px rgba(139, 92, 246, 0.1), 0 8px 30px -4px rgba(0, 0, 0, 0.4)'
                }}
                variants={fadeIn}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/10 via-transparent to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Icon with gradient background */}
                <div className={`relative inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r ${contact.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-8 h-8 text-white" />
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${contact.color} opacity-20 blur-lg group-hover:opacity-40 transition-opacity duration-300`} />
                </div>
                {/* Content */}
                <div className="relative">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300">
                    {contact.label}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">{contact.description}</p>
                  <a
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-300 group-hover:translate-x-1 transform transition-transform font-medium"
                  >
                    {contact.value}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </a>
                </div>
                {/* Animated border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to Action */}
        {/* <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-8 rounded-3xl bg-gradient-to-r from-purple-900/30 via-gray-900/50 to-blue-900/30 border border-purple-500/20 backdrop-blur-sm">
            <div className="text-center sm:text-left">
              <h3 className="text-2xl font-bold text-white mb-2">
                Ready to Start Your Project?
              </h3>
              <p className="text-gray-300">
                Let's discuss how I can help bring your vision to life.
              </p>
            </div>
            <button
              onClick={() => window.open('https://wa.me/917349150972?text=Hi! I would like to discuss a project with you.', '_blank')}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/30 whitespace-nowrap"
            >
              Start a Project
              <ArrowRight className="w-5 h-5 inline-block ml-2" />
            </button>
          </div>
        </div> */}
      </div>
    </section>
  );
}