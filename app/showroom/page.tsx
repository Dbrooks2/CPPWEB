"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Mail, Facebook, Instagram } from "lucide-react"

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

export default function ShowroomPage() {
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
              Showroom
            </h1>
            <div className="max-w-2xl mx-auto">
              <blockquote className="text-xl italic text-black leading-relaxed">
                <span className="text-4xl opacity-80" style={{ color: 'rgba(220, 203, 188, 1)' }}>"</span>
                Experience our curated collection of premium materials and finishes for your Cape Cod renovation.
              </blockquote>
            </div>
          </div>

          {/* Showroom Content */}
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left Section - Showroom Introduction */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-3xl font-script text-black font-medium">
                  Visit Our Showroom
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Step into our beautifully curated showroom where you can explore our extensive collection of premium materials, fixtures, and finishes. Our expert team is here to guide you through every selection, ensuring your vision comes to life with the highest quality products.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  From custom cabinetry and countertops to lighting and hardware, discover the perfect elements to transform your Cape Cod home into a space that reflects your unique style and lifestyle.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-script text-black font-medium">
                  What You'll Find
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2" style={{ color: 'rgba(220, 203, 188, 1)' }}>•</span>
                    Custom kitchen and bathroom cabinetry
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2" style={{ color: 'rgba(220, 203, 188, 1)' }}>•</span>
                    Premium countertop materials (quartz, granite, marble)
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2" style={{ color: 'rgba(220, 203, 188, 1)' }}>•</span>
                    Designer lighting fixtures and hardware
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2" style={{ color: 'rgba(220, 203, 188, 1)' }}>•</span>
                    Flooring options and tile selections
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2" style={{ color: 'rgba(220, 203, 188, 1)' }}>•</span>
                    Paint colors and wallpaper samples
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2" style={{ color: 'rgba(220, 203, 188, 1)' }}>•</span>
                    Window treatments and accessories
                  </li>
                </ul>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-script text-black font-medium">
                  Showroom Hours
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM</p>
                  <p><strong>Saturday:</strong> 10:00 AM - 4:00 PM</p>
                  <p><strong>Sunday:</strong> By appointment only</p>
                </div>
                <p className="text-sm text-gray-600">
                  We recommend calling ahead to schedule a consultation for the best experience.
                </p>
              </div>
            </div>

            {/* Right Section - Showroom Images */}
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Image
                    src="/Kitchen1.jpg"
                    alt="Kitchen Showroom"
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded-lg shadow-lg"
                  />
                  <h4 className="text-lg font-medium text-black">Kitchen Gallery</h4>
                  <p className="text-gray-600 text-sm">Explore our custom kitchen designs and cabinetry options.</p>
                </div>
                <div className="space-y-4">
                  <Image
                    src="/bathroom.jpg"
                    alt="Bathroom Showroom"
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded-lg shadow-lg"
                  />
                  <h4 className="text-lg font-medium text-black">Bathroom Collection</h4>
                  <p className="text-gray-600 text-sm">Discover luxury fixtures and premium materials.</p>
                </div>
              </div>

              <div className="space-y-4">
                <Image
                  src="/interior-design-kitchen.jpg"
                  alt="Showroom Interior"
                  width={600}
                  height={300}
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
                <h4 className="text-lg font-medium text-black">Main Showroom</h4>
                <p className="text-gray-600 text-sm">Our spacious showroom features multiple vignettes showcasing different styles and finishes.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="text-xl font-script text-black font-medium mb-4">
                  Schedule a Consultation
                </h4>
                <p className="text-gray-700 mb-4">
                  Ready to start your renovation journey? Book a private consultation with our design experts.
                </p>
                <Link href="#" className="inline-block bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                  Book Appointment
                </Link>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mt-16 pt-8 border-t border-gray-200">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <h4 className="text-lg font-medium text-black mb-2">Location</h4>
                <p className="text-gray-600">123 Main Street<br />Hyannis, MA 02601</p>
              </div>
              <div>
                <h4 className="text-lg font-medium text-black mb-2">Contact</h4>
                <p className="text-gray-600">(508) 555-0123<br />info@capepropertypros.com</p>
              </div>
              <div>
                <h4 className="text-lg font-medium text-black mb-2">Follow Us</h4>
                <div className="flex justify-center space-x-4">
                  <Link href="https://www.facebook.com/cppkitchenbath/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:opacity-80">
                    <Facebook className="w-5 h-5" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                  </Link>
                                     <Link href="https://www.instagram.com/cppkitchenbath/?hl=en" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:opacity-80">
                     <Instagram className="w-5 h-5" style={{ filter: 'brightness(0.8) saturate(1.2) hue-rotate(15deg)' }} />
                   </Link>
                  <Link href="#" className="text-gray-600 hover:opacity-80">
                    <PinterestIcon />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Google Maps */}
          <div className="mt-16">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-script text-black mb-4 font-medium">
                Visit Our Showroom
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Located in the heart of West Dennis, our showroom is easily accessible and offers plenty of parking. Stop by to explore our latest designs and meet our team.
              </p>
            </div>
            <div className="text-center mb-4">
              <h3 className="text-2xl font-bold text-black">CPP Kitchen and Bath</h3>
            </div>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  src="https://www.google.com/maps?q=394+Main+Street+Unit+2,+West+Dennis,+MA+02670&output=embed"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Cape Property Pros Showroom Location"
                  className="w-full h-[450px]"
                ></iframe>
              </div>
              
              <div className="p-8 bg-gray-50">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-script text-black mb-4 font-medium">
                      Get Directions
                    </h3>
                                         <div className="space-y-3 text-gray-700">
                       <p><strong>Address:</strong> 394 Main Street Unit 2, West Dennis, MA 02670</p>
                       <p><strong>Phone:</strong> (508) 555-0123</p>
                       <p><strong>Email:</strong> info@capepropertypros.com</p>
                     </div>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-script text-black mb-4 font-medium">
                      Parking & Access
                    </h3>
                    <div className="space-y-3 text-gray-700">
                      <p>• Free parking available in our lot</p>
                      <p>• Wheelchair accessible entrance</p>
                      <p>• Located near downtown Hyannis</p>
                      <p>• Easy access from Route 28</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
} 