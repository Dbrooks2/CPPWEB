"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Mail, Facebook, Instagram, Award, Users, Clock, MapPin, Star } from "lucide-react"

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

export default function AboutPage() {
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
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-gray-50 to-white py-20 mb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-6xl font-script text-black mb-6 font-medium">
                  Our Story
                </h1>
                <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                  For over 15 years, Cape Property Pros has been transforming homes across Cape Cod, bringing coastal elegance and modern sophistication to every project. We believe that every home deserves to be both beautiful and functional.
                </p>
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <Award className="w-6 h-6" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                    <span className="text-sm font-medium text-gray-700">15+ Years Experience</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-6 h-6" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                    <span className="text-sm font-medium text-gray-700">500+ Happy Clients</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <Image
                  src="/Kitchen1.jpg"
                  alt="Cape Property Pros Showroom"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">"Absolutely transformed our kitchen!"</p>
                  <p className="text-xs text-gray-500">- Sarah M., Hyannis</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Values */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-script text-black mb-4 font-medium">
              Our Mission
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              To create timeless, functional spaces that enhance the lives of Cape Cod families while preserving the unique character and charm of our coastal community.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
                              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 0.3), rgba(196, 174, 158, 0.3), rgba(155, 133, 117, 0.3))'
                }}>
                  <Award className="w-8 h-8" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                </div>
              <h3 className="text-xl font-script text-black mb-3 font-medium">Quality Craftsmanship</h3>
              <p className="text-gray-700">
                We use only the finest materials and employ skilled craftsmen who take pride in every detail of your renovation.
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
                              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 0.3), rgba(196, 174, 158, 0.3), rgba(155, 133, 117, 0.3))'
                }}>
                  <Users className="w-8 h-8" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                </div>
              <h3 className="text-xl font-script text-black mb-3 font-medium">Personalized Service</h3>
              <p className="text-gray-700">
                Every project is unique, and we work closely with you to understand your vision and bring it to life.
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
                              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 0.3), rgba(196, 174, 158, 0.3), rgba(155, 133, 117, 0.3))'
                }}>
                  <Clock className="w-8 h-8" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                </div>
              <h3 className="text-xl font-script text-black mb-3 font-medium">Timely Delivery</h3>
              <p className="text-gray-700">
                We respect your time and complete projects on schedule, keeping you informed every step of the way.
              </p>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="bg-gray-50 py-16 mb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-script text-black mb-12 text-center font-medium">
              Our Journey
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 1), rgba(196, 174, 158, 1), rgba(155, 133, 117, 1))'
                }}>
                  <span className="text-white font-bold text-xl">2009</span>
                </div>
                <h3 className="text-lg font-medium text-black mb-2">Founded</h3>
                <p className="text-gray-700 text-sm">
                  Started with a vision to transform Cape Cod homes with quality craftsmanship and personalized service.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 1), rgba(196, 174, 158, 1), rgba(155, 133, 117, 1))'
                }}>
                  <span className="text-white font-bold text-xl">2015</span>
                </div>
                <h3 className="text-lg font-medium text-black mb-2">Expanded</h3>
                <p className="text-gray-700 text-sm">
                  Opened our first showroom in Hyannis, offering a full range of design and renovation services.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 1), rgba(196, 174, 158, 1), rgba(155, 133, 117, 1))'
                }}>
                  <span className="text-white font-bold text-xl">2020</span>
                </div>
                <h3 className="text-lg font-medium text-black mb-2">Innovation</h3>
                <p className="text-gray-700 text-sm">
                  Introduced sustainable materials and smart home technology to our renovation projects.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 1), rgba(196, 174, 158, 1), rgba(155, 133, 117, 1))'
                }}>
                  <span className="text-white font-bold text-xl">2024</span>
                </div>
                <h3 className="text-lg font-medium text-black mb-2">Today</h3>
                <p className="text-gray-700 text-sm">
                  Serving over 500 happy clients across Cape Cod with award-winning design and renovation services.
                </p>
              </div>
            </div>
          </div>
        </div>



        {/* Call to Action */}
        <div className="rounded-2xl p-12 text-center" style={{
          background: 'linear-gradient(to right, rgba(220, 203, 188, 0.1), rgba(196, 174, 158, 0.1), rgba(155, 133, 117, 0.1))'
        }}>
          <h2 className="text-4xl font-script text-black mb-4 font-medium">
            Ready to Transform Your Home?
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Let's discuss your renovation project and create the home of your dreams. Our team is ready to bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-black text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors font-medium">
              Schedule Consultation
            </Link>
            <Link href="/projects" className="border border-black text-black px-8 py-4 rounded-lg hover:bg-black hover:text-white transition-colors font-medium">
              View Our Work
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
} 