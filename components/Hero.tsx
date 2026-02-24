import Image from 'next/image';
import ChatButton from './ChatButton';

export default function Hero() {
  return (
    <section className="w-full">
      <div className="max-w-8xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-1 sm:gap-6 items-center">
          {/* LEFT CONTENT */}
          <div className="space-y-8">
            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-black">
              Your Trusted Coinbase <br />
              Support: {" We're"} Here To Help With Every Step
            </h1>

            {/* Description */}
            <p className="text-gray-600 text-lg sm:text-xl max-w-xl leading-relaxed">
              We’re your trusted partner, offering reliable support for buying,
              selling, and using cryptocurrency, while also assisting with any
              complaints or issues you may have.
            </p>

            {/* CTA */}
            <ChatButton className="px-6 py-2 bg-white border border-gray-200 rounded-md text-blue-800 font-semibold tracking-wide shadow-sm hover:shadow-md transition">
              AI POWERED SUPPORT
            </ChatButton>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative w-full h-100 sm:h-125 lg:h-150  ">
            <Image
              src="/images/hero.png"
              alt="Coinbase Support Preview"
              fill
              className="object-contain rounded-3xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
