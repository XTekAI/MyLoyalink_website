'use client';

import { motion } from 'motion/react';
import { ArrowRight, PlayCircle, CheckCircle2, Wallet } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#050314] text-white">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-40 -right-40 w-[800px] h-[800px] rounded-full bg-accent/10 blur-[120px] animate-pulse"></div>
        <div className="absolute top-40 -left-40 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[#8776E5] font-semibold text-sm mb-8 backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-[#8776E5] animate-pulse"></span>
              The &quot;Netflix of Loyalty&quot; is here
            </div>
            
            <h1 className="font-display text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-8">
              Your Brand in Their <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8776E5] to-[#654FDE]">Digital Wallet.</span><br />
              No App Required.
            </h1>
            
            <p className="text-xl text-white/70 mb-10 leading-relaxed max-w-xl font-light">
              The global loyalty platform for barbershops, salons, and restaurants. Transform one-time visitors into lifelong fans via Apple Wallet & Google Pay.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 mb-10">
              <Link 
                href="#contact" 
                className="uiverse-button inline-flex justify-center items-center gap-2 bg-[#27187D] hover:bg-[#654FDE] text-white px-8 py-4 rounded-full text-lg font-bold transition-all shadow-[0_0_20px_rgba(39,24,125,0.4)] hover:shadow-[0_0_30px_rgba(101,79,222,0.6)] hover:-translate-y-1"
              >
                Start Your 14-Day Free Trial
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button suppressHydrationWarning className="uiverse-button group inline-flex justify-center items-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-full text-lg font-bold transition-all backdrop-blur-md">
                <PlayCircle className="w-5 h-5 text-[#8776E5] group-hover:scale-110 transition-transform" />
                Watch Demo
              </button>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm text-white/50 font-medium">
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> No credit card required</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Setup in 15 minutes</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Cancel anytime</div>
            </div>
          </motion.div>

          {/* Phone Mockup Representation */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative lg:ml-auto w-full max-w-md mx-auto"
          >
            {/* Glossy Backdrop for Depth */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-[#8776E5]/10 blur-[100px] -z-10 rounded-full animate-pulse"></div>
            
            <div className="relative aspect-[1/2] w-full max-w-[340px] mx-auto z-10 p-4 bg-[#0a0613] rounded-[48px] border-[10px] border-[#150d27] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)]">
              {/* Internal Screen */}
              <div className="h-full w-full bg-[#f8fafc] rounded-[32px] overflow-hidden flex flex-col">
                {/* Wallet Style Header */}
                <div className="h-28 bg-[#111] text-white px-8 pt-16 pb-4 flex justify-between items-end">
                  <span className="text-2xl font-bold font-display">Wallet</span>
                </div>
                
                <div className="flex-1 p-5 overflow-y-auto">
                  {/* The Pass */}
                  <div className="bg-gradient-to-br from-[#27187D] to-[#654FDE] rounded-2xl p-6 text-white shadow-2xl h-72 relative overflow-hidden transition-all hover:scale-[1.02] cursor-pointer active:scale-95">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                    <div className="flex justify-between items-start mb-10 relative z-10">
                      <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-[#27187D] font-extrabold text-2xl shadow-inner border shadow-white/20">
                        M
                      </div>
                      <span className="text-xs font-bold bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full uppercase tracking-widest border border-white/20">VIP Member</span>
                    </div>
                    
                    <div className="relative z-10">
                      <h3 className="text-2xl font-bold mb-1 font-display">MyLoyalink</h3>
                      <p className="text-white/70 text-sm mb-6">Premium Coffee & Co.</p>
                      
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-[10px] text-white/50 uppercase tracking-[0.2em] mb-1 font-bold">Points Balance</p>
                          <p className="text-4xl font-extrabold font-display leading-none">1,250</p>
                        </div>
                        <div className="w-14 h-14 bg-white p-1.5 rounded-xl shadow-lg">
                          {/* QR Mockup */}
                          <div className="w-full h-full bg-[#111] rounded-sm flex flex-wrap p-1" style={{ opacity: 0.9 }}>
                            <div className="w-1/2 h-1/2 border-r border-b border-white/10 bg-white/5"></div>
                            <div className="w-1/2 h-1/2 border-b border-white/10"></div>
                            <div className="w-1/2 h-1/2 border-r border-white/10"></div>
                            <div className="w-1/2 h-1/2 bg-white/20"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Push Notification Mockup */}
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1.5, duration: 0.6 }}
                    className="mt-8 bg-white/80 backdrop-blur-xl rounded-2xl p-5 shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-white flex gap-4 items-center"
                  >
                    <div className="w-11 h-11 bg-[#27187D] rounded-xl flex-shrink-0 flex items-center justify-center text-white shadow-lg shadow-[#27187D]/20">
                      <Wallet className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex justify-between items-start mb-0.5">
                        <p className="font-bold text-gray-900 text-sm">MyLoyalink</p>
                        <span className="text-[10px] text-gray-400 font-medium">now</span>
                      </div>
                      <p className="text-gray-600 text-xs leading-snug truncate">You&apos;re 50 points away from a free haircut!</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
            
            {/* Small Floating Elements */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#8776E5]/10 rounded-2xl blur-[40px] animate-bounce"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}




