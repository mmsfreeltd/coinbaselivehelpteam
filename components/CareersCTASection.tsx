
import Image from 'next/image';
import ChatButton from './ChatButton';

export default function CareersCTASection() {
  return (
    <section className="relative w-full overflow-hidden py-20 lg:py-28">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-700 to-blue-800" />

      {/* Decorative Circles */}
      <div className="absolute -top-32 -left-32 w-125 h-125 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-125 h-125 bg-white/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="space-y-8 text-white max-w-xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Working at Coinbase
            </h2>

            <p className="text-lg text-white/90 leading-relaxed">
              Our mission is to increase economic freedom in the world. Join us
              and make an impact at a global scale.
            </p>

            <ChatButton className="px-8 py-4 border border-white rounded-lg font-semibold tracking-wide hover:bg-white hover:text-blue-700 transition duration-300">
              CONTACT SUPPORT
            </ChatButton>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/images/people.avif"
              alt="Working at Coinbase"
              width={650}
              height={450}
              className="w-full max-w-162.5 h-auto rounded-xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
