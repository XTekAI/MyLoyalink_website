import { Zap, DollarSign, ScanLine, Globe } from 'lucide-react';

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-accent-dark/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-accent/20 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/4"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-accent font-semibold tracking-wide uppercase text-sm mb-3">Why Choose Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Built for speed. <br/> Designed for growth.
            </h3>
            <p className="text-lg text-white/80 mb-8 max-w-lg">
              We eliminate the barriers between you and your customers. No friction, no hidden fees, just pure retention power.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Speed of Setup</h4>
                  <p className="text-white/70">Go live in 15 minutes. Create your pass, print your QR code, and start scanning.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <DollarSign className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Cost-Effectiveness</h4>
                  <p className="text-white/70">Zero SMS costs. Unlimited free push notifications directly to their lock screen.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <ScanLine className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Frictionless UX</h4>
                  <p className="text-white/70">Customers simply scan a QR code to join. No forms, no passwords, no app store.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Globe className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Global Scalability</h4>
                  <p className="text-white/70">Whether you have one location or one thousand, our infrastructure scales with you.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-full bg-gradient-to-tr from-accent-dark to-primary border border-white/10 shadow-2xl p-8 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/dashboard/800/800')] opacity-20 mix-blend-overlay bg-cover bg-center"></div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 w-full max-w-sm shadow-2xl relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <div className="w-10 h-10 bg-white/20 rounded-full animate-pulse"></div>
                  <div className="w-24 h-4 bg-white/20 rounded-full"></div>
                </div>
                <div className="space-y-4">
                  <div className="h-3 bg-white/20 rounded-full w-full"></div>
                  <div className="h-3 bg-white/20 rounded-full w-5/6"></div>
                  <div className="h-3 bg-white/20 rounded-full w-4/6"></div>
                </div>
                <div className="mt-8 pt-6 border-t border-white/10 flex justify-between">
                  <div className="w-16 h-16 bg-white/20 rounded-lg"></div>
                  <div className="w-16 h-16 bg-white/20 rounded-lg"></div>
                  <div className="w-16 h-16 bg-white/20 rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
