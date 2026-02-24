import Image from 'next/image';
import ChatButton from './ChatButton';
export default function SupportSection() {
  const products = [
    {
      title: 'Coinbase',
      description: 'Buy, sell, use, spend cryptocurrency, and borrow cash',
      icon: '/images/icons/icon-1.svg',
    },
    {
      title: 'Coinbase One Card (Credit)',
      description: 'Use your card, manage transactions, earn rewards',
      icon: '/images/icons/icon-2.svg',
    },
    {
      title: 'Coinbase Wallet',
      description: 'Store your own cryptocurrency',
      icon: '/images/icons/icon-3.svg',
    },
    {
      title: 'Coinbase Prime',
      description: 'Cryptocurrency storage and trading for institutions',
      icon: '/images/icons/icon-4.svg',
    },
    {
      title: 'Coinbase Commerce',
      description: 'Accept cryptocurrency payments',
      icon: '/images/icons/icon-5.svg',
    },
    {
      title: 'Developer Platform',
      description: 'Coinbase Developer Platform APIs and Services',
      icon: '/images/icons/icon-6.png',
    },
  ];

  return (
    <section id="help" className="w-full py-20 lg:py-28 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-6">
          <span className="inline-block px-5 py-2 rounded-full border border-blue-800 text-blue-800 text-sm font-medium">
            Help by products
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
            We’re here to help
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            Review our top support articles that address common scenarios. If
            you need more help, choose your product and connect with our Support
            team.
          </p>
        </div>

        {/* Content Grid */}
        <div className="mt-16 grid lg:grid-cols-4 gap-10">
          {/* LEFT: Products */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition"
              >
                <div className="w-14 h-14 relative mb-6">
                  <Image
                    src={product.icon}
                    alt={product.title}
                    fill
                    className="object-contain"
                  />
                </div>

                <h3 className="text-lg font-semibold text-black mb-3">
                  {product.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {product.description}
                </p>
              </div>
            ))}
          </div>

          {/* RIGHT: Sidebar */}
          <div className="space-y-8">
            {/* Suspicious Activity */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="content flex items-start">
                <div className="left">
                  <h3 className="text-lg font-semibold mb-3">
                    Suspicious activity?
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    If you suspect your account has been compromised, you can
                    chat Coinbase Live Support to lock your account.
                  </p>
                </div>
                <div className="rig">
                  <div className="w-6 h-6 relative mb-6">
                    <Image
                      src="/images/icons/icon-7.svg"
                      alt="calls"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              <ChatButton className="w-full py-2 rounded-lg bg-blue-700 text-white font-medium hover:bg-blue-800 transition">
                Contact Us
              </ChatButton>
            </div>

            {/* Speak to Agent */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="content flex items-start">
                <div className="left">
                  <h3 className="text-lg font-semibold mb-3">
                    Need to speak to an agent?
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {` Tell us about your issue, and connect with a Livechat Support
                Agent. If you can't log in, we'll help troubleshoot.`}
                  </p>
                </div>
                <div className="rig">
                  <div className="w-6 h-6 relative mb-6">
                    <Image
                      src="/images/icons/icon-8.svg"
                      alt="calls"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              <ChatButton className="w-full py-2 rounded-lg bg-blue-700 text-white font-medium hover:bg-blue-800 transition">
                Chat With Us
              </ChatButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
