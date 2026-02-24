'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQSection() {
  const faqs = [
    {
      question: 'What is Coinbase?',
      answer:
        'Coinbase is a secure platform that makes it easy to buy, sell, and store cryptocurrency like Bitcoin, Ethereum, and more.',
    },
    {
      question: 'Is Coinbase Safe?',
      answer:
        'Yes. Coinbase uses industry-leading security measures, cold storage, and advanced encryption to protect user assets and data.',
    },
    {
      question: 'How can I contact Coinbase Support?',
      answer:
        'You can contact Coinbase Support through live chat, email support, or by accessing the Help Center directly from your account dashboard.',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      id="faqs"
      className="w-full bg-[#f3f3f3] py-20 lg:py-28 scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center space-y-6 mb-16">
          <span className="inline-block px-6 py-2 rounded-full border border-blue-600 text-blue-600 text-sm font-medium">
            FAQs
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={index}
                className="border border-gray-200 rounded-xl bg-white overflow-hidden"
              >
                {/* Question */}
                <button
                  onClick={() => toggle(index)}
                  className={`w-full flex items-center justify-between px-6 py-5 text-left transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  <span className="font-medium text-lg">{faq.question}</span>

                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${
                      isActive ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6 text-gray-600 leading-relaxed"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
