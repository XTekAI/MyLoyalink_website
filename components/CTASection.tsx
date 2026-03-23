'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-32 bg-white text-center relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-8">
            Ready to Increase Your Customer Retention by <span className="text-primary">40%?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Join the digital revolution. Start your trial today, no credit card required.
          </p>
          <Link 
            href="#contact" 
            className="uiverse-button inline-flex justify-center items-center gap-2 bg-primary hover:bg-accent-dark text-white px-10 py-5 rounded-full text-xl font-bold transition-all shadow-xl shadow-primary/30 hover:shadow-2xl hover:-translate-y-1"
          >
            Get Started Now
            <ArrowRight className="w-6 h-6" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
