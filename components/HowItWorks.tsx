'use client';

import { motion } from 'motion/react';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Create Your Pass',
      description: 'Design your custom branded digital pass in our intuitive dashboard. Add your logo, colors, and reward structure in minutes.',
    },
    {
      number: '02',
      title: 'Customers Scan to Join',
      description: 'Place your unique QR code at the register. Customers scan it with their camera to instantly add the pass to their Apple Wallet or Google Pay.',
    },
    {
      number: '03',
      title: 'Drive Repeat Visits',
      description: 'Send automated push notifications for birthdays, special offers, or when they haven\'t visited in a while. Watch your retention soar.',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Process</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">How It Works</h3>
          <p className="text-lg text-gray-600">
            Three simple steps to digitize your customer loyalty and automate your retention strategy.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gray-200 -z-10"></div>

          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="relative text-center"
            >
              <div className="w-24 h-24 mx-auto bg-white rounded-full border-4 border-secondary shadow-xl flex items-center justify-center mb-8 relative z-10">
                <span className="text-3xl font-black text-primary">{step.number}</span>
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h4>
              <p className="text-gray-600 leading-relaxed max-w-sm mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
