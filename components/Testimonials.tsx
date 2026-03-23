'use client';

import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    quote: "MyLoyalink completely transformed our retention. We ditched the paper punch cards, and now our customers love getting push notifications for free coffees. Revenue is up 25% in 3 months.",
    author: "Sarah Jenkins",
    role: "Owner, The Daily Grind Bistro",
    location: "London, UK",
    image: "https://picsum.photos/seed/sarah/100/100",
  },
  {
    quote: "The setup was incredibly fast. Within 15 minutes we had our branded pass live. Our clients love that they don't have to download yet another app. It just lives in their Apple Wallet.",
    author: "Marcus Rivera",
    role: "Founder, Fade & Co. Barbers",
    location: "New York, USA",
    image: "https://picsum.photos/seed/marcus/100/100",
  },
  {
    quote: "Being able to send a push notification to 500+ clients on a slow Tuesday morning is a superpower. We fill our empty chairs instantly. Best investment we've made this year.",
    author: "Elena Rossi",
    role: "Director, Bella Vita Salon",
    location: "Madrid, Spain",
    image: "https://picsum.photos/seed/elena/100/100",
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Global Success Stories</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Trusted by local businesses worldwide.</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-secondary p-8 rounded-3xl relative"
            >
              <div className="flex gap-1 text-amber-400 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 text-lg italic mb-8 relative z-10">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image 
                    src={testimonial.image} 
                    alt={testimonial.author}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.author}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-xs text-primary font-medium mt-0.5">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
