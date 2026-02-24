export default function StatsSection() {
  const stats = [
    {
      value: '$295B',
      label: 'Quarterly Trading Volume*',
    },
    {
      value: '$516B',
      label: 'Assets On Platform*',
    },
    {
      value: '100+',
      label: 'Countries Supported*',
    },
    {
      value: '4,700+',
      label: 'Employees*',
    },
  ];

  return (
    <section className="w-full py-20 lg:py-28 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        {/* Heading */}
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black leading-tight">
            Coinbase drives the <br className="hidden sm:block" />
            crypto economy forward
          </h2>

          <p className="text-gray-600 text-lg sm:text-xl leading-relaxed">
            Customers around the world discover and begin their journeys with
            crypto through Coinbase.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-3">
              <h3 className="text-4xl lg:text-5xl font-bold text-black">
                {stat.value}
              </h3>
              <p className="uppercase tracking-wide text-sm font-semibold text-gray-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
