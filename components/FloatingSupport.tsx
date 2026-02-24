import Image from 'next/image';
import ChatButton from './ChatButton';

export default function FloatingSupport() {
  return (
    <div className="fixed bottom-6 left-6 z-50">
      <ChatButton className="flex items-center gap-3 bg-white px-3 py-2 rounded-full shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 group">
        {/* Icon */}
        <div className="w-6 h-6 rounded-full bg-blue-800 flex items-center justify-center">
          <Image
            src="/images/logo.png"
            alt="Support"
            width={18}
            height={18}
            className="object-contain"
          />
        </div>

        {/* Text */}
        <span className="font-semibold text-blue-700 group-hover:text-blue-800 transition">
          Support Team
        </span>
      </ChatButton>
    </div>
  );
}
