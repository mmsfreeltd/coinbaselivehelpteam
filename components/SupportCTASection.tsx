import Image from 'next/image';
import { Mail } from 'lucide-react';
import ChatButton from './ChatButton';

export default function SupportCTASection() {
  return (
    <section id="contact" className="w-full py-20 lg:py-28 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-white border border-gray-200 rounded-2xl p-8 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Illustration */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <Image
              src="/images/support.png"
              alt="Support Illustration"
              width={400}
              height={300}
              className="object-contain"
            />
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-black leading-tight">
              {`Can't find what you're looking for?`}
            </h2>

            <ChatButton className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold text-sm tracking-wide transition shadow-lg hover:shadow-xl">
              <Mail className="w-5 h-5" />
              CONTACT SUPPORT
            </ChatButton>
          </div>
        </div>
      </div>
    </section>
  );
}
