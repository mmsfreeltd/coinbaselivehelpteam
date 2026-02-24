'use client';

import Image from 'next/image';

export default function BlogSection() {
  const blogs = [
    {
      title: 'How Coinbase monitors tokens we list for ongoing compliance',
      description:
        'Coinbase actively monitors the tokens we list to ensure they continue to meet our listing standards.',
      image: '/images/coinbase.avif',
    },
    {
      title: 'A deep dive into sanctions compliance',
      description:
        'Coinbase is dedicated to adhering to all applicable laws and regulations in the regions where we operate, ensuring customers can use our platform with confidence.',
      image: '/images/lock.avif',
    },
    {
      title: 'Identity verification and financial compliance',
      description:
        'Trust is founded on reliable security and protection — that’s why safeguarding your account and digital assets is our top priority.',
      image: '/images/contact.avif',
    },
  ];

  return (
    <section className="w-full py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-6">
          <span className="inline-block px-6 py-2 rounded-full border border-blue-800 text-blue-800 text-sm font-medium">
            Latest news
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
            Recent Compliance Blogs
          </h2>
        </div>

        {/* Blog Grid */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {blogs.map((blog, index) => (
            <div key={index} className="group cursor-pointer">
              {/* Image */}
              <div className="relative w-full h-55 rounded-2xl overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Badge */}
                <div className="absolute bottom-4 right-4 bg-blue-800 text-white text-xs px-4 py-2 rounded-full shadow-md">
                  By Coinbase
                </div>
              </div>

              {/* Content */}
              <div className="mt-6 space-y-4">
                <h3 className="text-xl font-semibold text-black group-hover:text-blue-800 transition">
                  {blog.title}
                </h3>

                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  {blog.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
