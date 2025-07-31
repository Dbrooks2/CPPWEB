"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Mail, Facebook, Instagram, Calendar, Tag, ArrowRight, Star } from "lucide-react"

// Custom Pinterest icon component
const PinterestIcon = () => (
  <svg
    className="w-5 h-5"
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z" />
  </svg>
)

export default function BlogPage() {
  const [navOpacity, setNavOpacity] = useState(1)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const maxScroll = 150 // Fade out over 150px of scrolling
      const opacity = Math.max(0, 1 - (scrollY / maxScroll))
      setNavOpacity(opacity)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Left Social Media Sidebar */}
      <div className="fixed left-0 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
        <div className="bg-white/90 backdrop-blur-sm rounded-r-lg shadow-lg p-4 space-y-4">
          <Link href="mailto:info@cppkitchenbath.com" className="block text-gray-600 hover:opacity-80 transition-colors">
            <Mail className="w-5 h-5" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
          </Link>
          <Link href="https://www.facebook.com/cppkitchenbath/" target="_blank" rel="noopener noreferrer" className="block text-gray-600 hover:opacity-80 transition-colors">
            <Facebook className="w-5 h-5" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
          </Link>
                     <Link href="https://www.instagram.com/cppkitchenbath/?hl=en" target="_blank" rel="noopener noreferrer" className="block text-gray-600 hover:opacity-80 transition-colors">
             <Instagram className="w-5 h-5" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
           </Link>
          <Link href="#" className="block text-gray-600 hover:opacity-80 transition-colors">
            <PinterestIcon />
          </Link>
        </div>
      </div>

      {/* Navigation Header */}
      <nav
        className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm transition-opacity duration-300"
        style={{ opacity: navOpacity }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-8 mt-20">
              <Link href="/projects" className="text-black hover:text-gray-600 font-medium uppercase tracking-wide">
                PROJECTS
              </Link>
              <Link href="/about" className="text-black hover:text-gray-600 font-medium uppercase tracking-wide">
                ABOUT US
              </Link>
              <Link href="/blog" className="text-black hover:text-gray-600 font-medium uppercase tracking-wide">
                BLOG
              </Link>
            </div>

            <div className="flex items-center">
              <Link href="/" className="text-center">
                <Image
                  src="/RoseCPP.png"
                  alt="Cape Property Pros Logo"
                  width={240}
                  height={96}
                  className="mt-20"
                />
              </Link>
            </div>

            <div className="flex items-center space-x-8 mt-20">
              <Link href="/showroom" className="text-black hover:text-gray-600 font-medium uppercase tracking-wide">
                SHOWROOM
              </Link>
              <Link href="/contact" className="text-black hover:text-gray-600 font-medium uppercase tracking-wide">
                CONTACT US
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center mb-16 pt-12">
            <h1 className="text-6xl font-script text-black mb-6 font-medium">
              Design & Inspiration
            </h1>
            <div className="max-w-2xl mx-auto">
              <blockquote className="text-xl italic text-black leading-relaxed">
                <span className="text-4xl opacity-80" style={{ color: 'rgba(220, 203, 188, 1)' }}>"</span>
                Discover the latest trends, renovation tips, and stunning transformations from Cape Cod's premier design team.
              </blockquote>
            </div>
          </div>

          {/* Featured Article */}
          <div className="mb-16">
            <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-8 shadow-lg">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center space-x-4 mb-4">
                                         <span className="text-white px-3 py-1 rounded-full text-sm font-medium" style={{
                       background: 'linear-gradient(to right, rgba(220, 203, 188, 1), rgba(196, 174, 158, 1), rgba(155, 133, 117, 1))'
                     }}>
                       FEATURED
                     </span>
                    <div className="flex items-center text-gray-600 text-sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      December 15, 2024
                    </div>
                  </div>
                  <h2 className="text-4xl font-script text-black mb-4 font-medium">
                    Coastal Elegance: Modernizing a Classic Cape Cod Kitchen
                  </h2>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                    See how we transformed a traditional Cape Cod kitchen into a modern masterpiece while preserving its coastal charm. From custom cabinetry to quartz countertops, discover the perfect balance of contemporary design and timeless appeal.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">4.9/5 (23 reviews)</span>
                    </div>
                                         <Link href="#" className="flex items-center font-medium" style={{
                       background: 'linear-gradient(to right, rgba(220, 203, 188, 1), rgba(196, 174, 158, 1), rgba(155, 133, 117, 1))',
                       WebkitBackgroundClip: 'text',
                       WebkitTextFillColor: 'transparent',
                       backgroundClip: 'text'
                     }}>
                       Read More <ArrowRight className="w-4 h-4 ml-2" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                     </Link>
                  </div>
                </div>
                <div className="relative">
                  <Image
                    src="/Kitchen1.jpg"
                    alt="Modern Cape Cod Kitchen"
                    width={600}
                    height={400}
                    className="rounded-lg shadow-lg"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                    Kitchen Design
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Blog Grid */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Article 1 */}
            <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <Image
                  src="/bathroom.jpg"
                  alt="Bathroom Renovation"
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-black text-white px-2 py-1 rounded text-xs font-medium">
                    BATHROOM
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center text-gray-600 text-sm mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  December 10, 2024
                </div>
                <h3 className="text-xl font-script text-black mb-3 font-medium">
                  5 Essential Elements for a Luxury Bathroom
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  From heated floors to smart mirrors, discover the must-have features that transform an ordinary bathroom into a spa-like retreat.
                </p>
                <Link href="#" className="font-medium text-sm" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 1), rgba(196, 174, 158, 1), rgba(155, 133, 117, 1))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  Read More →
                </Link>
              </div>
            </article>

            {/* Article 2 */}
            <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <Image
                  src="/bedroom.jpg"
                  alt="Bedroom Design"
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-black text-white px-2 py-1 rounded text-xs font-medium">
                    DESIGN TIPS
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center text-gray-600 text-sm mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  December 8, 2024
                </div>
                <h3 className="text-xl font-script text-black mb-3 font-medium">
                  Color Psychology in Home Design
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Learn how different color palettes can influence mood and create the perfect atmosphere for each room in your home.
                </p>
                <Link href="#" className="font-medium text-sm" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 1), rgba(196, 174, 158, 1), rgba(155, 133, 117, 1))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  Read More →
                </Link>
              </div>
            </article>

            {/* Article 3 */}
            <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <Image
                  src="/interior-design-kitchen.jpg"
                  alt="Kitchen Trends"
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-black text-white px-2 py-1 rounded text-xs font-medium">
                    TRENDS
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center text-gray-600 text-sm mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  December 5, 2024
                </div>
                <h3 className="text-xl font-script text-black mb-3 font-medium">
                  2025 Kitchen Design Trends to Watch
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  From sustainable materials to smart technology integration, explore the top kitchen design trends that will dominate 2025.
                </p>
                <Link href="#" className="font-medium text-sm" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 1), rgba(196, 174, 158, 1), rgba(155, 133, 117, 1))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  Read More →
                </Link>
              </div>
            </article>
          </div>

          {/* Categories Section */}
          <div className="bg-gray-50 rounded-2xl p-8 mb-16">
            <h2 className="text-3xl font-script text-black mb-8 text-center font-medium">
              Explore by Category
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              <Link href="#" className="bg-white p-6 rounded-lg text-center hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 0.3), rgba(196, 174, 158, 0.3), rgba(155, 133, 117, 0.3))'
                }}>
                  <Tag className="w-6 h-6" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                </div>
                <h3 className="font-medium text-black mb-2">Kitchen Design</h3>
                <p className="text-sm text-gray-600">12 articles</p>
              </Link>
              <Link href="#" className="bg-white p-6 rounded-lg text-center hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 0.3), rgba(196, 174, 158, 0.3), rgba(155, 133, 117, 0.3))'
                }}>
                  <Tag className="w-6 h-6" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                </div>
                <h3 className="font-medium text-black mb-2">Bathroom Renovation</h3>
                <p className="text-sm text-gray-600">8 articles</p>
              </Link>
              <Link href="#" className="bg-white p-6 rounded-lg text-center hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 0.3), rgba(196, 174, 158, 0.3), rgba(155, 133, 117, 0.3))'
                }}>
                  <Tag className="w-6 h-6" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                </div>
                <h3 className="font-medium text-black mb-2">Design Tips</h3>
                <p className="text-sm text-gray-600">15 articles</p>
              </Link>
              <Link href="#" className="bg-white p-6 rounded-lg text-center hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 0.3), rgba(196, 174, 158, 0.3), rgba(155, 133, 117, 0.3))'
                }}>
                  <Tag className="w-6 h-6" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                </div>
                <h3 className="font-medium text-black mb-2">Project Spotlights</h3>
                <p className="text-sm text-gray-600">6 articles</p>
              </Link>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="rounded-2xl p-12 text-center -mx-4 sm:-mx-6 lg:-mx-8" style={{
            background: 'linear-gradient(to right, rgba(220, 203, 188, 0.1), rgba(196, 174, 158, 0.1), rgba(155, 133, 117, 0.1))'
          }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-4xl font-script text-black mb-4 font-medium">
                Stay Inspired
              </h2>
              <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
                Get the latest design inspiration, renovation tips, and project updates delivered to your inbox every week.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:border-transparent"
                  style={{
                    outline: 'none'
                  }}
                />
                <button className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
} 