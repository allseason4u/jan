"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
const heroSlides = [
  {
    title: "Induction Stove",
    subtitle: "Smart Cooking, No Flames",
    offer: "Up to 30% OFF",
    image: "/assets/hero/induction.jpg",
  },
  {
    title: "Pressure Cooker",
    subtitle: "Quick and Healthy Meals",
    offer: "Kitchen Essential",
    image: "/assets/hero/cooker.jpg",
  },
  {
    title: "3‑Burner Gas Stove",
    subtitle: "Powerful Cooking Trio",
    offer: "Save Big Today",
    image: "/assets/hero/gasstock.jpg",
  },
  {
    title: "Mixer Grinder",
    subtitle: "Your Daily Kitchen Companion",
    offer: "Starting at ₹1999",
    image: "/assets/hero/mixer.jpg",
  },
];

const trendingProducts = [
  {
    name: "Induction Stove",
    price: "₹2,499",
    originalPrice: "₹3,299",
    tag: "Hot",
    rating: 4.7,
    reviews: 310,
    description: "Fast and flameless cooking with smart heat control",
    features: ["Touch Control", "Auto Shut-Off", "Compact Design"],
    image: "/assets/hero/induction.jpg",
  },
  {
    name: "Pressure Cooker",
    price: "₹1,299",
    originalPrice: "₹1,699",
    tag: "Deal",
    rating: 4.5,
    reviews: 212,
    description: "Durable stainless steel cooker for daily meals",
    features: ["5L Capacity", "ISI Certified", "Fast Cooking"],
    image: "/assets/hero/cooker.jpg",
  },
  {
    name: "3 Burner Gas Stove",
    price: "₹3,999",
    originalPrice: "₹4,499",
    tag: "Trending",
    rating: 4.6,
    reviews: 187,
    description: "Tough glass-top stove with 3 high-efficiency burners",
    features: ["Toughened Glass", "Anti-Skid Feet", "Brass Burners"],
    image: "/assets/hero/gasstock.jpg",
  },
  {
    name: "Mixer Grinder",
    price: "₹2,199",
    originalPrice: "₹2,799",
    tag: "Best Seller",
    rating: 4.8,
    reviews: 342,
    description: "Powerful mixi for chutneys, spices, and smoothies",
    features: ["750W Motor", "3 Jars", "Overload Protection"],
    image: "/assets/hero/mixer.jpg",
  },
  {
    name: "Clay Water Pot (Matka)",
    price: "₹349",
    originalPrice: "₹499",
    tag: "New",
    rating: 4.4,
    reviews: 129,
    description: "Natural clay pot to keep water cool & fresh",
    features: ["Eco-Friendly", "No Chemicals", "2L Capacity"],
    image: "/assets/hero/clay.jpg",
  },
];

const personalizedProducts = [
  {
    name: "Chandan Tree Sapling",
    price: "₹399",
    originalPrice: "₹499",
    tag: "Trending",
    rating: 4.7,
    reviews: 85,
    description: "Grow your own fragrant sandalwood tree at home",
    features: ["Healthy Sapling", "Easy to Grow", "Medicinal Uses"],
    image: "/assets/tree/Chandan.jpg",
  },
  {
    name: "Palm Tree Sapling",
    price: "₹299",
    originalPrice: "₹399",
    tag: "Green",
    rating: 4.5,
    reviews: 62,
    description: "Tropical tree for your garden or farm",
    features: ["Fast Growing", "Shade Provider", "Hardy Plant"],
    image: "/assets/tree/palm.jpg",
  },
  {
    name: "Chiku Tree Plant",
    price: "₹249",
    originalPrice: "₹349",
    tag: "Hot",
    rating: 4.4,
    reviews: 74,
    description: "Sweet fruit-bearing tree, perfect for orchards",
    features: ["Fruit Bearing", "Easy to Maintain", "High Yield"],
    image: "/assets/tree/Chiku.jpg",
  },
  {
    name: "Khurpa (Garden Hoe)",
    price: "₹149",
    originalPrice: "₹199",
    tag: "Essential",
    rating: 4.3,
    reviews: 54,
    description: "Hand tool for gardening and farming use",
    features: ["Ergonomic Grip", "Rust Resistant", "Lightweight"],
    image: "/assets/tree/Khurpa.jpg",
  },
  {
    name: "Atta Chakki (Grain Grinder)",
    price: "₹6,999",
    originalPrice: "₹7,999",
    tag: "Utility",
    rating: 4.6,
    reviews: 45,
    description: "Make fresh flour at home with ease",
    features: ["Stainless Steel", "Power Saver", "Multi-Grain Support"],
    image: "/assets/tree/AttaChakki.jpg",
  },
];

const recommendedProducts = [
  {
    name: "Neem Tree Sapling",
    price: "₹99",
    originalPrice: "₹149",
    tag: "Natural",
    rating: 4.8,
    reviews: 128,
    description: "Medicinal tree known for purifying air and soil",
    features: ["Fast Growth", "High Survival", "Organic"],
    image: "/assets/tree/NeemTreeSapling.jpg",
  },
  {
    name: "Desi Ghee Lamp (Diya Set)",
    price: "₹89",
    originalPrice: "₹129",
    tag: "Cultural",
    rating: 4.5,
    reviews: 102,
    description: "Traditional diyas for pooja and rural decor",
    features: ["Clay Material", "Handmade", "Eco-Friendly"],
    image: "/assets/tree/DesiGheeLamp.jpeg",
  },
  {
    name: "Solar Lantern",
    price: "₹499",
    originalPrice: "₹699",
    tag: "Energy Saver",
    rating: 4.6,
    reviews: 89,
    description: "Portable solar-powered lantern for rural households",
    features: ["Rechargeable", "10hr Backup", "USB Charging"],
    image: "/assets/tree/SolarLantern.jpg",
  },
  {
    name: "Matka Stand (Iron)",
    price: "₹199",
    originalPrice: "₹299",
    tag: "Handy",
    rating: 4.2,
    reviews: 51,
    description: "Sturdy support for earthen water pots",
    features: ["Anti-Rust", "Heavy Duty", "Easy to Assemble"],
    image: "/assets/tree/MatkaStand.jpeg",
  },
  {
    name: "Hand Sprayer",
    price: "₹149",
    originalPrice: "₹199",
    tag: "Farming",
    rating: 4.4,
    reviews: 66,
    description: "Useful for spraying fertilizers and pesticides in gardens",
    features: ["1.5L Capacity", "Adjustable Nozzle", "Durable"],
    image: "/assets/tree/HandSprayer.jpg",
  },
  {
    name: "Manual Seed Sower",
    price: "₹349",
    originalPrice: "₹449",
    tag: "Agriculture",
    rating: 4.1,
    reviews: 39,
    description: "Efficient tool for sowing seeds evenly in small farms",
    features: ["Easy Grip", "Lightweight", "Precision Seeder"],
    image: "/assets/tree/ManualSeedSower.jpg",
  },
];

const categories = [
  { name: "Electronics", icon: "📱", color: "bg-blue-50 hover:bg-blue-100" },
  { name: "Fashion", icon: "👕", color: "bg-pink-50 hover:bg-pink-100" },
  { name: "Home", icon: "🏠", color: "bg-green-50 hover:bg-green-100" },
  { name: "Beauty", icon: "💄", color: "bg-purple-50 hover:bg-purple-100" },
  { name: "Sports", icon: "⚽", color: "bg-orange-50 hover:bg-orange-100" },
  { name: "Books", icon: "📚", color: "bg-indigo-50 hover:bg-indigo-100" },
  { name: "Toys", icon: "🧸", color: "bg-yellow-50 hover:bg-yellow-100" },
  { name: "Automotive", icon: "🚗", color: "bg-red-50 hover:bg-red-100" },
];

export default function Landing() {
  const [slide, setSlide] = useState(0);
  const [trendingSlide, setTrendingSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setSlide((prev) => (prev + 1) % heroSlides.length),
      4200
    );
    return () => clearInterval(interval);
  }, []);

  const StarRating = ({ value, reviews = null }) => (
    <div className="flex items-center space-x-1">
      <div className="flex text-yellow-400 text-sm">
        {Array.from({ length: 5 }).map((_, idx) => (
          <span
            key={idx}
            className={
              idx < Math.round(value) ? "text-yellow-400" : "text-gray-300"
            }
          >
            ★
          </span>
        ))}
      </div>
      <span className="text-xs text-gray-500">
        {value} {reviews && `(${reviews})`}
      </span>
    </div>
  );

  const nextTrendingSlide = (products) => {
    setTrendingSlide((prev) => (prev + 1) % Math.ceil(products.length / 4));
  };

  const prevTrendingSlide = (products) => {
    setTrendingSlide(
      (prev) =>
        (prev - 1 + Math.ceil(products.length / 4)) %
        Math.ceil(products.length / 4)
    );
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-900">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white text-xs py-2 px-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex space-x-4 text-xs">
            <span className="flex items-center space-x-1">
              <span>📞</span>
              <span>24/7 Support</span>
            </span>
            <span className="flex items-center space-x-1">
              <span>🚚</span>
              <span>Free Shipping Over $50</span>
            </span>
          </div>
          <div className="flex items-center space-x-3 text-xs">
            <button className="hover:text-blue-300 transition-colors">
              Login
            </button>
            <span className="text-gray-400">|</span>
            <button className="hover:text-blue-300 transition-colors">
              Register
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          {/* Top Bar */}
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
                ModernShop
              </h1>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-xl mx-6">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search for products, brands, and more"
                  className="w-full pl-4 pr-12 py-2 rounded-full text-sm text-gray-800 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-gray-500"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm hover:bg-blue-700 transition">
                  Search
                </button>
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              {/* Wishlist */}
              <button className="relative p-2 hover:bg-gray-100 rounded-full transition">
                <svg
                  className="w-5 h-5 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  3
                </span>
              </button>

              {/* Cart */}
              <button className="relative p-2 hover:bg-gray-100 rounded-full transition">
                <svg
                  className="w-5 h-5 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-2.5 5m0 0h15M9 21a1 1 0 100-2 1 1 0 000 2zm6 0a1 1 0 100-2 1 1 0 000 2z"
                  />
                </svg>
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  7
                </span>
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="border-t border-gray-100 bg-white">
            <div className="px-2 py-2">
              <div className="flex items-center justify-center space-x-4 overflow-x-auto text-sm scrollbar-hide">
                {[
                  "Categories",
                  "New Arrivals",
                  "Best Sellers",
                  "Deals",
                  "Electronics",
                  "Fashion",
                  "Home & Garden",
                  "Sports",
                ].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="whitespace-nowrap px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section - Smaller and fades to bottom */}
      <section className="relative h-80 w-full overflow-hidden">
        {heroSlides.map((slideItem, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-all duration-1000 ${
              slide === i ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          >
            <Image
              src={slideItem.image}
              alt={slideItem.title}
              width={900}
              height={500}
              className="w-full h-full object-cover"
            />
            {/* <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-white"></div> */}
            {/* <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-white"></div> */}

            <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
              <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-4 py-1 text-xs mb-3 font-semibold shadow-lg border border-white/20">
                {slideItem.offer}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-3 drop-shadow-lg leading-tight">
                {slideItem.title}
              </h2>
              <p className="text-sm md:text-base mb-4 opacity-90 drop-shadow max-w-xl leading-relaxed">
                {slideItem.subtitle}
              </p>
              <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold text-sm hover:bg-gray-100 transition-all shadow-xl hover:scale-105 transform duration-300">
                Shop Now
              </button>
            </div>
          </div>
        ))}

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                slide === i
                  ? "bg-white scale-125"
                  : "bg-white/60 hover:bg-white/80"
              }`}
            ></button>
          ))}
        </div>
      </section>

      {/* New Trending Products - Slidable */}
      <section className="pt-8 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-1">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                New & Trending
              </h2>
              <p className="text-sm text-gray-600">
                Discover the latest products everyone's talking about
              </p>
            </div>
          </div>

          <button
            onClick={() => prevTrendingSlide(trendingProducts)}
            className="absolute top-1/2 left-29 z-10 -translate-y-1/2 bg-white border border-gray-300 shadow-md rounded-full p-2 hover:bg-gray-100 transition"
          >
            <svg
              className="w-5 h-5 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Right Slider Button */}
          <button
            onClick={() => nextTrendingSlide(trendingProducts)}
            className="absolute top-1/2 right-29 z-10 -translate-y-1/2 bg-white border border-gray-300 shadow-md rounded-full p-2 hover:bg-gray-100 transition"
          >
            <svg
              className="w-5 h-5 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          <div className="overflow-hidden py-6 px-0 bg-gradient-to-b from-white to-gray-50">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${trendingSlide * 100}%)` }}
            >
              {Array.from({
                length: Math.ceil(trendingProducts.length / 4),
              }).map((_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {trendingProducts
                      .slice(slideIndex * 4, (slideIndex + 1) * 4)
                      .map((prod, idx) => (
                        <div
                          key={idx}
                          className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-shadow duration-300 group min-h-[480px] flex flex-col justify-between"
                        >
                          <div className="relative overflow-hidden rounded-t-2xl">
                            <Image
                              src={prod.image}
                              alt={prod.name}
                              width={500}
                              height={55}
                              className="h-55 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />

                            <span
                              className={`absolute top-2 left-2 px-3 py-1 text-xs font-bold rounded-full shadow-md ${
                                prod.tag === "New"
                                  ? "bg-gradient-to-r from-blue-500 to-blue-700"
                                  : prod.tag === "Hot"
                                  ? "bg-gradient-to-r from-red-500 to-red-700"
                                  : prod.tag === "Trending"
                                  ? "bg-gradient-to-r from-purple-500 to-purple-700"
                                  : prod.tag === "Deal"
                                  ? "bg-gradient-to-r from-orange-500 to-orange-700"
                                  : "bg-gradient-to-r from-green-500 to-green-700"
                              } text-white`}
                            >
                              {prod.tag}
                            </span>
                            <button className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-all opacity-0 group-hover:opacity-100">
                              <svg
                                className="w-4 h-4 text-gray-700"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                />
                              </svg>
                            </button>
                          </div>

                          <div className="p-4">
                            <h3 className="text-sm font-semibold text-gray-900 mb-1 truncate">
                              {prod.name}
                            </h3>
                            <p className="text-xs text-gray-600 mb-2 line-clamp-2 min-h-[2.5rem]">
                              {prod.description}
                            </p>

                            <StarRating
                              value={prod.rating}
                              reviews={prod.reviews}
                            />

                            <div className="flex flex-wrap gap-2 mt-2 mb-3 min-h-[2rem]">
                              {prod.features.slice(0, 2).map((feature, i) => (
                                <span
                                  key={i}
                                  className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                                >
                                  {feature}
                                </span>
                              ))}
                            </div>

                            {/* PRICE + ADD TO CART INLINE */}
                            <div className="flex flex-col gap-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <span className="text-lg font-bold text-blue-600">
                                    {prod.price}
                                  </span>
                                  <span className="text-sm line-through text-gray-400">
                                    {prod.originalPrice}
                                  </span>
                                </div>
                                <span className="text-xs text-green-600 font-semibold">
                                  Save $
                                  {parseInt(prod.originalPrice.slice(1)) -
                                    parseInt(prod.price.slice(1))}
                                </span>
                              </div>

                              <button
                                className="w-full bg-gray-950 hover:bg-gray-900 text-white py-2 rounded-lg text-sm font-semibold transition-all duration-300 shadow hover:shadow-md"
                                style={{ minHeight: "2.5rem" }} // ensures height doesn't change
                              >
                                Add to Cart
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* New Trending Products - Slidable */}
      <section className="pt-8 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-1">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Picked Just For You
              </h2>
              <p className="text-sm text-gray-600">
                Based on your browsing history and preferences
              </p>
            </div>
          </div>

          {/* Left Slider Button */}
          <button
            onClick={() => prevTrendingSlide(personalizedProducts)}
            className="absolute top-1/2 left-29 z-10 -translate-y-1/2 bg-white border border-gray-300 shadow-md rounded-full p-2 hover:bg-gray-100 transition"
          >
            <svg
              className="w-5 h-5 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Right Slider Button */}
          <button
            onClick={() => nextTrendingSlide(personalizedProducts)}
            className="absolute top-1/2 right-29 z-10 -translate-y-1/2 bg-white border border-gray-300 shadow-md rounded-full p-2 hover:bg-gray-100 transition"
          >
            <svg
              className="w-5 h-5 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          <div className="overflow-hidden py-6 px-0 bg-gradient-to-b from-white to-gray-50">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${trendingSlide * 100}%)` }}
            >
              {Array.from({
                length: Math.ceil(personalizedProducts.length / 4),
              }).map((_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {personalizedProducts
                      .slice(slideIndex * 4, (slideIndex + 1) * 4)
                      .map((prod, idx) => (
                        <div
                          key={idx}
                          className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-shadow duration-300 group min-h-[480px] flex flex-col justify-between"
                        >
                          <div className="relative overflow-hidden rounded-t-2xl">
                            <Image
                              width={500}
                              height={55}
                              src={prod.image}
                              alt={prod.name}
                              className="h-55 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <span
                              className={`absolute top-2 left-2 px-3 py-1 text-xs font-bold rounded-full shadow-md ${
                                prod.tag === "New"
                                  ? "bg-gradient-to-r from-blue-500 to-blue-700"
                                  : prod.tag === "Hot"
                                  ? "bg-gradient-to-r from-red-500 to-red-700"
                                  : prod.tag === "Trending"
                                  ? "bg-gradient-to-r from-purple-500 to-purple-700"
                                  : prod.tag === "Deal"
                                  ? "bg-gradient-to-r from-orange-500 to-orange-700"
                                  : "bg-gradient-to-r from-green-500 to-green-700"
                              } text-white`}
                            >
                              {prod.tag}
                            </span>
                            <button className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-all opacity-0 group-hover:opacity-100">
                              <svg
                                className="w-4 h-4 text-gray-700"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                />
                              </svg>
                            </button>
                          </div>

                          <div className="p-4">
                            <h3 className="text-sm font-semibold text-gray-900 mb-1 truncate">
                              {prod.name}
                            </h3>
                            <p className="text-xs text-gray-600 mb-2 line-clamp-2 min-h-[2.5rem]">
                              {prod.description}
                            </p>

                            <StarRating
                              value={prod.rating}
                              reviews={prod.reviews}
                            />

                            <div className="flex flex-wrap gap-2 mt-2 mb-3 min-h-[2rem]">
                              {prod.features.slice(0, 2).map((feature, i) => (
                                <span
                                  key={i}
                                  className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                                >
                                  {feature}
                                </span>
                              ))}
                            </div>

                            <div className="flex flex-col gap-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <span className="text-lg font-bold text-blue-600">
                                    {prod.price}
                                  </span>
                                  <span className="text-sm line-through text-gray-400">
                                    {prod.originalPrice}
                                  </span>
                                </div>
                                <span className="text-xs text-green-600 font-semibold">
                                  Save $
                                  {parseInt(prod.originalPrice.slice(1)) -
                                    parseInt(prod.price.slice(1))}
                                </span>
                              </div>

                              <button
                                className="w-full bg-gray-950 hover:bg-gray-900 text-white py-2 rounded-lg text-sm font-semibold transition-all duration-300 shadow hover:shadow-md"
                                style={{ minHeight: "2.5rem" }} // ensures height doesn't change
                              >
                                Add to Cart
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pt-8 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-1">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Recommended for You
              </h2>
              <p className="text-sm text-gray-600">
                Based on items you viewed recently
              </p>
            </div>
          </div>

          {/* Left Slider Button */}
          <button
            onClick={() => prevTrendingSlide(recommendedProducts)}
            className="absolute top-1/2 left-29 z-10 -translate-y-1/2 bg-white border border-gray-300 shadow-md rounded-full p-2 hover:bg-gray-100 transition"
          >
            <svg
              className="w-5 h-5 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Right Slider Button */}
          <button
            onClick={() => nextTrendingSlide(recommendedProducts)}
            className="absolute top-1/2 right-29 z-10 -translate-y-1/2 bg-white border border-gray-300 shadow-md rounded-full p-2 hover:bg-gray-100 transition"
          >
            <svg
              className="w-5 h-5 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          <div className="overflow-hidden py-6 px-0 bg-gradient-to-b from-white to-gray-50">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${trendingSlide * 100}%)` }}
            >
              {Array.from({
                length: Math.ceil(recommendedProducts.length / 4),
              }).map((_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {recommendedProducts
                      .slice(slideIndex * 4, (slideIndex + 1) * 4)
                      .map((prod, idx) => (
                        <div
                          key={idx}
                          className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-shadow duration-300 group min-h-[480px] flex flex-col justify-between"
                        >
                          <div className="relative overflow-hidden rounded-t-2xl">
                            <Image
                              width={500}
                              height={55}
                              src={prod.image}
                              alt={prod.name}
                              className="h-55 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <span
                              className={`absolute top-2 left-2 px-3 py-1 text-xs font-bold rounded-full shadow-md ${
                                prod.tag === "New"
                                  ? "bg-gradient-to-r from-blue-500 to-blue-700"
                                  : prod.tag === "Hot"
                                  ? "bg-gradient-to-r from-red-500 to-red-700"
                                  : prod.tag === "Trending"
                                  ? "bg-gradient-to-r from-purple-500 to-purple-700"
                                  : prod.tag === "Deal"
                                  ? "bg-gradient-to-r from-orange-500 to-orange-700"
                                  : "bg-gradient-to-r from-green-500 to-green-700"
                              } text-white`}
                            >
                              {prod.tag}
                            </span>
                            <button className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-all opacity-0 group-hover:opacity-100">
                              <svg
                                className="w-4 h-4 text-gray-700"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                />
                              </svg>
                            </button>
                          </div>

                          <div className="p-4">
                            <h3 className="text-sm font-semibold text-gray-900 mb-1 truncate">
                              {prod.name}
                            </h3>
                            <p className="text-xs text-gray-600 mb-2 line-clamp-2 min-h-[2.5rem]">
                              {prod.description}
                            </p>

                            <StarRating
                              value={prod.rating}
                              reviews={prod.reviews}
                            />

                            <div className="flex flex-wrap gap-2 mt-2 mb-3 min-h-[2rem]">
                              {prod.features.slice(0, 2).map((feature, i) => (
                                <span
                                  key={i}
                                  className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                                >
                                  {feature}
                                </span>
                              ))}
                            </div>

                            {/* PRICE + ADD TO CART INLINE */}
                            <div className="flex flex-col gap-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <span className="text-lg font-bold text-blue-600">
                                    {prod.price}
                                  </span>
                                  <span className="text-sm line-through text-gray-400">
                                    {prod.originalPrice}
                                  </span>
                                </div>
                                <span className="text-xs text-green-600 font-semibold">
                                  Save $
                                  {parseInt(prod.originalPrice.slice(1)) -
                                    parseInt(prod.price.slice(1))}
                                </span>
                              </div>

                              <button
                                className="w-full bg-gray-950 hover:bg-gray-900 text-white py-2 rounded-lg text-sm font-semibold transition-all duration-300 shadow hover:shadow-md"
                                style={{ minHeight: "2.5rem" }} // ensures height doesn't change
                              >
                                Add to Cart
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Shop by Category
            </h2>
            <p className="text-sm text-gray-600">
              Find exactly what you're looking for
            </p>
          </div>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                className={`${cat.color} p-4 rounded-xl flex flex-col items-center cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-1 border border-gray-100`}
              >
                <div className="text-3xl mb-2">{cat.icon}</div>
                <h4 className="font-semibold text-gray-900 text-center text-xs">
                  {cat.name}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
            Stay Updated with Latest{" "}
            <span className="text-yellow-300">Deals</span>
          </h2>
          <p className="text-base md:text-lg text-blue-100 mb-8">
            Subscribe now and be the first to know about new arrivals, exclusive
            offers, and flash sales!
          </p>
          <form className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full md:w-auto flex-1 px-5 py-3 rounded-full text-sm text-gray-900 bg-white placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-yellow-300 shadow"
            />
            <button
              type="submit"
              className="bg-yellow-300 hover:bg-yellow-400 text-gray-900 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 shadow-md"
            >
              Subscribe Now
            </button>
          </form>
          <p className="text-xs text-blue-200 mt-4 italic">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">ModernShop</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Your premium destination for quality products and exceptional
                service. Shop with confidence.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <span className="text-lg">📘</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors"
                >
                  <span className="text-lg">🐦</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors"
                >
                  <span className="text-lg">📷</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                >
                  <span className="text-lg">💼</span>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 text-lg">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors hover:underline"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors hover:underline"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors hover:underline"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors hover:underline"
                  >
                    Press
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 text-lg">
                Customer Service
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors hover:underline"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors hover:underline"
                  >
                    Returns
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors hover:underline"
                  >
                    Shipping Info
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors hover:underline"
                  >
                    Track Order
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 text-lg">Legal</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors hover:underline"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors hover:underline"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors hover:underline"
                  >
                    Cookie Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors hover:underline"
                  >
                    Accessibility
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>
              &copy; 2024 ModernShop. All rights reserved. | Designed with ❤️
              for amazing shopping experiences.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
