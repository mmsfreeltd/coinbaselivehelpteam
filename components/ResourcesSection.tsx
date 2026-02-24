import Image from 'next/image';
import { Plus, Link as LinkIcon } from 'lucide-react';

export default function ResourcesSection() {
  const resources = [
    {
      title: 'Learn the basics',
      description:
        'Explore beginner guides, practical tutorials, and market updates on Bitcoin, Ethereum and more.',
      image: '/images/learn.webp',
    },
    {
      title: 'Explore more crypto',
      description:
        'Browse real-time prices, charts, and daily movers for thousands of cryptocurrencies, all in one place.',
      image: '/images/explore.avif',
    },
    {
      title: 'Guide to DeFi tokens and altcoins',
      description:
        "From Aave to Zcash, decide what to trade with our beginner's guide",
      image: '/images/guide.png',
    },
  ];

  return (
    <section className="w-full py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {resources.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              {/* Image Container */}
              <div className="relative w-full h-60 rounded-2xl overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-white/80 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center gap-6">
                  <button className="w-16 h-16 rounded-xl bg-blue-700 flex items-center justify-center shadow-lg hover:scale-110 transition">
                    <Plus className="text-white w-6 h-6" />
                  </button>

                  <button className="w-16 h-16 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg hover:scale-110 transition">
                    <LinkIcon className="text-white w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Text Content */}
              <div className="mt-6 space-y-3">
                <h3 className="text-xl font-semibold text-black">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
