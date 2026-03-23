export default function About() {
  return (
    <section className="py-24 bg-secondary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">Our Mission</h2>
        <p className="text-3xl md:text-4xl font-semibold text-gray-900 leading-tight mb-8">
          Leveling the playing field for local businesses by providing <span className="text-primary">enterprise-grade loyalty technology</span> to every shop owner worldwide.
        </p>
        <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        <p className="mt-8 text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
          We believe that small businesses shouldn&apos;t need a massive budget or a custom app to build deep, lasting relationships with their customers. MyLoyalink bridges the gap, turning every smartphone into a direct channel for your brand.
        </p>
      </div>
    </section>
  );
}
