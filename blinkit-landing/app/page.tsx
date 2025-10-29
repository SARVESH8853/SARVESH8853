"use client";

import { useState } from "react";

export default function Home() {
  const [location, setLocation] = useState("");

  const categories = [
    { name: "Vegetables & Fruits", emoji: "🥬", color: "bg-green-100" },
    { name: "Dairy & Breakfast", emoji: "🥛", color: "bg-blue-100" },
    { name: "Munchies", emoji: "🍿", color: "bg-yellow-100" },
    { name: "Cold Drinks & Juices", emoji: "🥤", color: "bg-orange-100" },
    { name: "Instant & Frozen Food", emoji: "🍕", color: "bg-red-100" },
    { name: "Tea, Coffee & More", emoji: "☕", color: "bg-amber-100" },
    { name: "Bakery & Biscuits", emoji: "🍪", color: "bg-pink-100" },
    { name: "Sweet Tooth", emoji: "🍰", color: "bg-purple-100" },
    { name: "Atta, Rice & Dal", emoji: "🌾", color: "bg-lime-100" },
    { name: "Chicken, Meat & Fish", emoji: "🍗", color: "bg-rose-100" },
    { name: "Paan Corner", emoji: "🌿", color: "bg-teal-100" },
    { name: "Organic & Healthy", emoji: "🥗", color: "bg-emerald-100" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-3xl font-bold text-yellow-400">blinkit</h1>
              <div className="hidden md:flex items-center space-x-2 text-sm">
                <span className="font-semibold">Delivery in 10 minutes</span>
              </div>
            </div>
            <button className="px-6 py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors">
              Login
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-yellow-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                India's last minute app
              </h2>
              <p className="text-xl text-gray-600">
                Get groceries, essentials, and more delivered to your doorstep in just 10 minutes
              </p>
              
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="Enter your delivery location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-yellow-400 text-lg"
                  />
                  <button className="px-8 py-4 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-colors text-lg whitespace-nowrap">
                    Check Availability
                  </button>
                </div>
                <p className="text-sm text-gray-500">
                  Available in 1000+ cities across India
                </p>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-gray-900">10 min</div>
                  <div className="text-sm text-gray-600">Delivery</div>
                </div>
                <div className="h-12 w-px bg-gray-300"></div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">1000+</div>
                  <div className="text-sm text-gray-600">Cities</div>
                </div>
                <div className="h-12 w-px bg-gray-300"></div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">20,000+</div>
                  <div className="text-sm text-gray-600">Products</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-yellow-400 to-green-400 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                  <div className="bg-white rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">🛒</span>
                      <span className="text-sm font-semibold text-green-600">In Stock</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Fresh Groceries</h3>
                    <p className="text-gray-600">Delivered in 10 minutes to your doorstep</p>
                    <div className="flex items-center justify-between pt-4">
                      <span className="text-3xl font-bold text-gray-900">₹299</span>
                      <button className="px-6 py-3 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-colors">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-200 to-green-200 rounded-3xl blur-3xl opacity-30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <div
                key={index}
                className={`${category.color} rounded-2xl p-6 text-center cursor-pointer hover:scale-105 transition-transform duration-200 shadow-sm hover:shadow-md`}
              >
                <div className="text-5xl mb-3">{category.emoji}</div>
                <h3 className="text-sm font-semibold text-gray-800">{category.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Why Choose Blinkit?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto text-4xl">
                ⚡
              </div>
              <h3 className="text-xl font-bold text-gray-900">10 Minute Delivery</h3>
              <p className="text-gray-600">
                Lightning-fast delivery to your doorstep. Order now, receive in 10 minutes.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center mx-auto text-4xl">
                ✓
              </div>
              <h3 className="text-xl font-bold text-gray-900">Fresh Products</h3>
              <p className="text-gray-600">
                Quality guaranteed. We ensure all products are fresh and of the highest quality.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center mx-auto text-4xl">
                💰
              </div>
              <h3 className="text-xl font-bold text-gray-900">Best Prices</h3>
              <p className="text-gray-600">
                Competitive pricing with regular offers and discounts on your favorite products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section className="py-16 bg-gradient-to-br from-yellow-400 via-yellow-300 to-green-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Download the Blinkit App
              </h2>
              <p className="text-xl text-gray-800">
                Get exclusive deals and faster checkout. Available on iOS and Android.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center space-x-3">
                  <span className="text-2xl">📱</span>
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="text-lg font-bold">App Store</div>
                  </div>
                </button>
                <button className="px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center space-x-3">
                  <span className="text-2xl">🤖</span>
                  <div className="text-left">
                    <div className="text-xs">Get it on</div>
                    <div className="text-lg font-bold">Google Play</div>
                  </div>
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-3xl p-8 shadow-2xl">
                <div className="aspect-[9/16] bg-gradient-to-br from-yellow-100 to-green-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="text-6xl">📱</div>
                    <div className="text-2xl font-bold text-gray-900">Blinkit App</div>
                    <div className="text-gray-600">Your 10-minute store</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">blinkit</h3>
              <p className="text-gray-400">India's last minute app</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white cursor-pointer">About Us</li>
                <li className="hover:text-white cursor-pointer">Careers</li>
                <li className="hover:text-white cursor-pointer">Blog</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white cursor-pointer">Help Center</li>
                <li className="hover:text-white cursor-pointer">Contact Us</li>
                <li className="hover:text-white cursor-pointer">FAQs</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white cursor-pointer">Privacy Policy</li>
                <li className="hover:text-white cursor-pointer">Terms of Service</li>
                <li className="hover:text-white cursor-pointer">Refund Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Blinkit. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
