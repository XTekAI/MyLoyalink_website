'use client';

import { motion } from 'motion/react';
import { Smartphone, Bell, Gift, BarChart3 } from 'lucide-react';

const features = [
  {
    title: 'Digital Wallet Integration',
    description: 'Instantly issue branded loyalty cards to Apple Wallet & Google Pay.',
    icon: Smartphone,
    color: 'bg-blue-50 text-blue-600',
    benefits: ['Apple Wallet ready', 'Google Pay support', 'No app downloads', 'Frictionless signup']
  },
  {
    title: 'Push Notification Engine',
    description: 'Send direct-to-lock-screen promotions, reminders, and updates instantly.',
    icon: Bell,
    color: 'bg-purple-50 text-purple-600',
    benefits: ['Direct to lock screen', 'Bypass the email inbox', 'High open rates', 'Location-based alerts']
  },
  {
    title: 'Automated Rewards & Tiers',
    description: 'Automatically upgrade customers to VIP tiers and trigger dynamic rewards.',
    icon: Gift,
    color: 'bg-pink-50 text-pink-600',
    benefits: ['Automate upgrades', 'Visit-based rewards', 'Spend-based tracking', 'VIP exclusivity']
  },
  {
    title: 'Real-time Analytics',
    description: 'Know your best customers with real-time tracking of scans and redemptions.',
    icon: BarChart3,
    color: 'bg-emerald-50 text-emerald-600',
    benefits: ['Track scans instantly', 'Revenue attribution', 'Deep customer insights', 'Global dashboard']
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Core Services</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Everything you need to increase revenue and retention.</h3>
          <p className="text-lg text-gray-600">
            A complete suite of tools designed to keep your customers coming back, without the hassle of building your own app.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="plan"
            >
              <div className="inner">
                <span className="pricing">
                  <span>
                    <feature.icon className="w-5 h-5" />
                  </span>
                </span>
                <p className="title">{feature.title}</p>
                <p className="info">
                  {feature.description}
                </p>
                <ul className="features">
                  {feature.benefits.map((benefit, i) => (
                    <li key={i}>
                      <span className="icon">
                        <svg height="24" width="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path d="M0 0h24v24H0z" fill="none"></path>
                          <path fill="currentColor" d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z"></path>
                        </svg>
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="action">
                  <button suppressHydrationWarning className="plan-button uiverse-button">Learn More</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
