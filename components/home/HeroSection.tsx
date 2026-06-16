
import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="min-h-[600px] flex items-center bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left Side - Text Content */}
          <div className="flex-1 space-y-6">
            <div className="space-y-2">
              <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full">
                Welcome to Our Store
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Discover Amazing
                <span className="text-blue-600"> Products</span>
              </h1>
            </div>
            
            <p className="text-lg text-gray-600 max-w-lg">
              Shop the latest trends in fashion, electronics, and home goods. 
              Quality products at affordable prices.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-lg font-semibold transition duration-200 shadow-lg hover:shadow-xl"
              >
                Shop Now
              </Link>
              <Link
                href="/about"
                className="inline-block border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-3.5 rounded-lg font-semibold transition duration-200"
              >
                Learn More
              </Link>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-2xl font-bold text-gray-900">10K+</p>
                <p className="text-sm text-gray-500">Happy Customers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">500+</p>
                <p className="text-sm text-gray-500">Products</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">4.9★</p>
                <p className="text-sm text-gray-500">Average Rating</p>
              </div>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="flex-1 relative">
            <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=800&h=600&fit=crop"
                alt="Shopping"
                fill
                className="object-cover"
                priority
              />
              {/* Optional overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent" />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-4 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold">Free Shipping</p>
                  <p className="text-xs text-gray-500">On orders over $50</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}