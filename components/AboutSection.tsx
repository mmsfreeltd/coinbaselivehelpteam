'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const tabs = [
  {
    id: 'about',
    label: 'About Us',
    content: `At Coinbase, we're committed to empowering customers with the support they need to navigate the world of crypto. Our mission is to drive economic freedom for over 1 billion people by offering a trusted platform for trading, staking, safekeeping, and global transfers. Our live support team is here to assist you every step of the way, ensuring a smooth and secure experience. Together with the crypto community, we advocate for responsible rules to make crypto accessible to everyone, everywhere`,
  },
  {
    id: 'vision',
    label: 'Our Vision',
    content: `Our vision is a world where on-chain technology becomes the foundation of the digital economy. We are dedicated to building critical infrastructure that supports on-chain activity and helping developers create the future of the internet. Together with the global crypto community, we strive to create a more open, inclusive financial system where the benefits of cryptocurrency are available to people everywhere, ensuring economic freedom for all.`,
  },
  {
    id: 'mission',
    label: 'Our Mission',
    content: `At Coinbase, our mission is to empower individuals and institutions by providing trusted support and seamless access to the world of cryptocurrencies. We aim to drive economic freedom for over 1 billion people by offering a platform that simplifies crypto trading, staking, safekeeping, and global transfers. Through our dedicated live support team, we ensure that our customers have the guidance they need to confidently engage with crypto assets, while advocating for responsible rules to make crypto accessible to all.`,
  },
];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState('about');

  const activeContent = tabs.find((tab) => tab.id === activeTab);

  return (
    <section
      id="about"
      className="w-full bg-[#f3f3f3] py-16 lg:py-24 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT IMAGE */}
          <div className="relative w-full h-100 lg:h-125">
            <Image
              src="/images/about.jpg"
              alt="About Coinbase"
              fill
              className="object-cover rounded-xl"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="space-y-8">
            {/* Small Label */}
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-blue-800"></span>
              <span className="uppercase tracking-wide text-sm font-semibold text-gray-600">
                Who We Are
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
              About Coinbase
            </h2>

            {/* Tabs */}
            <div className="sm:flex sm:flex-wrap gap-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 my-2 sm:w-fit w-full rounded font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-blue-800 text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Animated Content */}
            <div className="min-h-30">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-gray-600 text-lg leading-relaxed"
                >
                  {activeContent?.content}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
