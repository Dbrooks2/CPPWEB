"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Mail, Facebook, Instagram, Phone, MapPin, Clock } from "lucide-react"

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

export default function ContactPage() {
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
              Contact Us
            </h1>
            <div className="max-w-2xl mx-auto">
              <blockquote className="text-xl italic text-black leading-relaxed">
                <span className="text-4xl opacity-80" style={{ color: 'rgba(220, 203, 188, 1)' }}>"</span>
                Ready to transform your Cape Cod home? Let's start the conversation.
              </blockquote>
            </div>
          </div>

          {/* Contact Content */}
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left Section - Contact Form */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-3xl font-script text-black font-medium">
                  Get In Touch
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  We'd love to hear about your renovation project. Fill out the form below and we'll get back to you within 24 hours to schedule your consultation.
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-transparent"
                      style={{
                        outline: 'none'
                      }}
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-transparent"
                      style={{
                        outline: 'none'
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-transparent"
                    style={{
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-transparent"
                    style={{
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-sm font-medium text-gray-700 mb-2">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-transparent"
                    style={{
                      outline: 'none'
                    }}
                  >
                    <option value="">Select a project type</option>
                    <option value="kitchen">Kitchen Renovation</option>
                    <option value="bathroom">Bathroom Renovation</option>
                    <option value="full-home">Full Home Renovation</option>
                    <option value="addition">Home Addition</option>
                    <option value="design">Interior Design</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    placeholder="Tell us about your project, timeline, and any specific requirements..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-transparent resize-none"
                    style={{
                      outline: 'none'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white py-4 px-6 rounded-lg hover:bg-gray-800 transition-colors font-medium"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Right Section - Contact Information */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-3xl font-script text-black font-medium">
                  Contact Information
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Visit our showroom or reach out to us directly. We're here to help bring your vision to life.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <MapPin className="w-6 h-6" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-black mb-2">Visit Our Showroom</h3>
                    <p className="text-gray-700">
                      123 Main Street<br />
                      Hyannis, MA 02601
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <Phone className="w-6 h-6" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-black mb-2">Call Us</h3>
                    <p className="text-gray-700">
                      (508) 555-0123<br />
                      <a href="mailto:info@cppkitchenbath.com" style={{
                  background: 'linear-gradient(to right, rgba(220, 203, 188, 1), rgba(196, 174, 158, 1), rgba(155, 133, 117, 1))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                        info@cppkitchenbath.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <Clock className="w-6 h-6" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-black mb-2">Business Hours</h3>
                    <div className="text-gray-700 space-y-1">
                      <p><strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM</p>
                      <p><strong>Saturday:</strong> 10:00 AM - 4:00 PM</p>
                      <p><strong>Sunday:</strong> By appointment only</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-script text-black font-medium mb-4">
                  Why Choose Cape Property Pros?
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2" style={{ color: 'rgba(220, 203, 188, 1)' }}>•</span>
                    Over 15 years of Cape Cod renovation experience
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2" style={{ color: 'rgba(220, 203, 188, 1)' }}>•</span>
                    Full-service design and construction
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2" style={{ color: 'rgba(220, 203, 188, 1)' }}>•</span>
                    Premium materials and craftsmanship
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2" style={{ color: 'rgba(220, 203, 188, 1)' }}>•</span>
                    Licensed and insured professionals
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2" style={{ color: 'rgba(220, 203, 188, 1)' }}>•</span>
                    Personalized attention to every project
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium text-black">Follow Us</h3>
                <div className="flex space-x-4">
                  <Link href="https://www.facebook.com/cppkitchenbath/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:opacity-80 transition-colors">
                    <Facebook className="w-6 h-6" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                  </Link>
                  <Link href="https://www.instagram.com/cppkitchenbath/?hl=en" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:opacity-80 transition-colors">
                    <Instagram className="w-6 h-6" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                  </Link>
                  <Link href="#" className="text-gray-600 hover:opacity-80 transition-colors">
                    <PinterestIcon />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-16 pt-8 border-t border-gray-200">
            <div className="bg-gray-100 rounded-lg p-8 text-center">
              <h3 className="text-2xl font-script text-black font-medium mb-4">
                Visit Our Showroom
              </h3>
              <p className="text-gray-700 mb-6">
                Located in the heart of Hyannis, our showroom is easily accessible from all Cape Cod communities.
              </p>
              <div className="bg-white p-4 rounded-lg inline-block">
                <p className="text-sm text-gray-600">
                  <strong>Coming Soon:</strong> Interactive map and directions
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
} 