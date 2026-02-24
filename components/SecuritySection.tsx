import Image from 'next/image';

export default function SecuritySection() {
  return (
    <section className="w-full bg-[#f3f3f3] py-20 lg:py-32 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="space-y-8 max-w-xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-blue-600"></span>
              <span className="flex items-center gap-2 text-sm font-semibold text-gray-600">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                Security
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black leading-tight">
              The most reliable crypto exchange.
            </h2>

            {/* Description */}
            <p className="text-gray-600 text-lg leading-relaxed">
              We’re the most trusted platform for individuals and businesses to
              buy, sell, and manage cryptocurrency.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/images/shield.gif" // place inside /public/images
              alt="Security Illustration"
              width={500}
              height={500}
              className="w-full max-w-125 h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
