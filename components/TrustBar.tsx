import { Star, Globe2, CreditCard, Ban } from 'lucide-react';

export default function TrustBar() {
  return (
    <section className="py-10 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
          
          <div className="flex flex-col items-center justify-center text-center px-4">
            <div className="flex items-center gap-1 text-amber-400 mb-2">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
            </div>
            <p className="text-2xl font-bold text-gray-900">4.9/5</p>
            <p className="text-sm text-gray-500 font-medium mt-1">Average Rating</p>
          </div>

          <div className="flex flex-col items-center justify-center text-center px-4">
            <div className="bg-primary/10 p-2 rounded-full mb-2 text-primary">
              <Globe2 className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-gray-900">50+</p>
            <p className="text-sm text-gray-500 font-medium mt-1">Active Countries</p>
          </div>

          <div className="flex flex-col items-center justify-center text-center px-4">
            <div className="bg-accent/10 p-2 rounded-full mb-2 text-accent-dark">
              <CreditCard className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-gray-900">1M+</p>
            <p className="text-sm text-gray-500 font-medium mt-1">Passes Issued</p>
          </div>

          <div className="flex flex-col items-center justify-center text-center px-4">
            <div className="bg-emerald-50 p-2 rounded-full mb-2 text-emerald-600">
              <Ban className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-gray-900">Zero</p>
            <p className="text-sm text-gray-500 font-medium mt-1">App Downloads Needed</p>
          </div>

        </div>
      </div>
    </section>
  );
}
