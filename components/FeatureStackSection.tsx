'use client';

import Image from 'next/image';
import { Check } from 'lucide-react';

export default function FeatureStackSection() {
  return (
    <section className="w-full py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-32">
        {/* ===================== TOP BLOCK ===================== */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 max-w-xl">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-blue-800"></span>
              <span className="flex items-center gap-2 text-sm font-semibold text-gray-600 uppercase tracking-wide">
                <Image
                  src="/images/logo.png"
                  alt="Coinbase feature"
                  width={600}
                  height={400}
                  className="w-5 h-5"
                />
                Coinbase
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black leading-tight">
              Buy, sell, and store hundreds of cryptocurrencies.
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed">
              From Bitcoin to Dogecoin, we make it easy to buy and sell
              cryptocurrency. Protect your crypto with best in class cold
              storage.
            </p>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/images/coinbase.jpg"
              alt="Coinbase feature"
              width={600}
              height={400}
              className="w-full max-w-150 h-auto rounded-xl"
            />
          </div>
        </div>

        {/* ===================== BOTTOM BLOCK ===================== */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="flex justify-center lg:justify-start order-2 lg:order-1">
            <Image
              src="/images/browser.avif"
              alt="Coinbase Wallet"
              width={600}
              height={500}
              className="w-full max-w-150 h-auto"
            />
          </div>

          {/* Right Content */}
          <div className="space-y-8 max-w-xl order-1 lg:order-2">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-blue-600"></span>
              <span className="flex items-center gap-2 text-sm font-semibold text-gray-600 uppercase tracking-wide">
                <Image
                  src="/images/logo.png"
                  alt="Coinbase feature"
                  width={600}
                  height={400}
                  className="w-5 h-5"
                />
                Web3
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
              Coinbase Wallet
            </h2>

            <p className="text-gray-600 text-lg">
              Meet the web3 wallet that lets you do more and worry less
            </p>

            {/* Bullet List */}
            <ul className="space-y-4">
              {[
                'Store your crypto and NFTs securely',
                'Access decentralized apps (dApps) like Uniswap and OpenSea',
                'Buy crypto using a bank transfer or debit card',
                'Protect your digital assets with industry-leading security',
                'Connect to Coinbase to easily transfer funds between your accounts',
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-gray-700"
                >
                  <Check className="w-5 h-5 text-blue-600 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
