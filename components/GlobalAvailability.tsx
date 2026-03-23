import { Globe2 } from 'lucide-react';

export default function GlobalAvailability() {
  return (
    <section className="py-24 bg-primary text-white text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/worldmap/1920/1080')] opacity-10 mix-blend-overlay bg-cover bg-center"></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-8">
          <Globe2 className="w-10 h-10 text-accent" />
        </div>
        <h2 className="text-3xl md:text-5xl font-bold mb-6">Available in every language and every currency.</h2>
        <p className="text-xl text-white/80 max-w-2xl mx-auto">
          Powering businesses from America to Europe and beyond. MyLoyalink is designed to scale with your ambition, wherever your customers are.
        </p>
      </div>
    </section>
  );
}
