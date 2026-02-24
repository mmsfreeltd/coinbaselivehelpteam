import Image from 'next/image';

export default function ProofSection() {
  const features = [
    {
      title: 'Get the help you need, when you need it',
      description:
        'You can reach our support team anytime by emailing us or chatting with our virtual assistant. Depending on the time, you may also connect with a live support agent. For quick solutions to common issues, visit our Help Center.',
      icon: '/images/icons/icon-9.svg',
    },
    {
      title: 'We honor your rights to control your personal information.',
      description:
        'We only collect the essential personal data needed to offer you the best protection and services, and we are transparent about how we use it and why we share it.',
      icon: '/images/icons/icon-10.svg',
    },
    {
      title: 'We hold our customers’ assets 1:1',
      description:
        'Your crypto is yours, plain and simple. Coinbase never lends or uses your assets without your consent. We also provide top-tier security and comprehensive risk management programs to ensure your assets are fully protected.',
      icon: '/images/icons/icon-11.svg',
    },
    {
      title:
        'We use cutting-edge encryption and security measures to protect your assets.',
      description:
        'The technology behind our platform is built with industry-leading security and encryption at its core. Our dedicated security team is always working to ensure that both you and your assets are safeguarded against emerging threats.',
      icon: '/images/icons/icon-12.svg',
    },
  ];

  return (
    <section className="w-full bg-[#f3f3f3] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-6">
          <span className="inline-block px-5 py-2 rounded-full border border-blue-600 text-blue-600 text-sm font-medium">
            Secured
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
            The proof is in our platform
          </h2>

          <p className="text-gray-600 text-lg">Here’s why you can trust us:</p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid sm:grid-cols-1 md:grid-cols-2 gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100"
            >
              <div className="w-14 h-14 relative mb-6">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  fill
                  className="object-contain"
                />
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-black mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
