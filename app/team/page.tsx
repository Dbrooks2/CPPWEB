"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Mail, Facebook, Instagram } from "lucide-react"

// Custom Pinterest icon component
const PinterestIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.690 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.888-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.357-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.001 24c6.624 0 11.999-5.373 11.999-12C24 5.372 18.627.001 12.001.001z"/>
  </svg>
)

export default function TeamPage() {
  const [navOpacity, setNavOpacity] = useState(1)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const maxScroll = 300 // Fade out over 300px of scrolling
      const opacity = Math.max(0, 1 - (scrollY / maxScroll))
      setNavOpacity(opacity)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Left Social Media Sidebar */}
      <div className="fixed left-4 top-1/2 transform -translate-y-1/2 z-40 flex flex-col space-y-4">
        <Link 
          href="mailto:info@cppkitchenbath.com" 
          className="backdrop-blur-sm p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          style={{
            background: 'linear-gradient(to right, rgba(220, 203, 188, 0.8), rgba(196, 174, 158, 0.75), rgba(155, 133, 117, 0.7))'
          }}
        >
          <Mail className="w-5 h-5 text-white hover:text-gray-100" />
        </Link>
        <Link 
          href="https://www.facebook.com/cppkitchenbath/"
          target="_blank"
          rel="noopener noreferrer"
          className="backdrop-blur-sm p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          style={{
            background: 'linear-gradient(to right, rgba(220, 203, 188, 0.8), rgba(196, 174, 158, 0.75), rgba(155, 133, 117, 0.7))'
          }}
        >
          <Facebook className="w-5 h-5 text-white hover:text-blue-200" />
        </Link>
        <Link 
          href="https://www.instagram.com/cppkitchenbath/?hl=en" 
          target="_blank"
          rel="noopener noreferrer"
          className="backdrop-blur-sm p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          style={{
            background: 'linear-gradient(to right, rgba(220, 203, 188, 0.8), rgba(196, 174, 158, 0.75), rgba(155, 133, 117, 0.7))'
          }}
        >
          <Instagram className="w-5 h-5 text-white hover:text-pink-200" />
        </Link>
        <Link 
          href="#" 
          className="backdrop-blur-sm p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          style={{
            background: 'linear-gradient(to right, rgba(220, 203, 188, 0.8), rgba(196, 174, 158, 0.75), rgba(155, 133, 117, 0.7))'
          }}
        >
          <div className="w-5 h-5 text-white hover:text-red-200">
            <PinterestIcon />
          </div>
        </Link>
      </div>

      {/* Navigation Header */}
      <nav 
        className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm transition-opacity duration-300" 
        style={{ opacity: navOpacity }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-8">
              <Link href="/projects" className="text-black hover:text-gray-600 font-medium uppercase tracking-wide">
                PROJECTS
              </Link>
              <Link href="#" className="text-black hover:text-gray-600 font-medium uppercase tracking-wide">
                DESIGN
              </Link>
                             <Link href="/blog" className="text-black hover:text-gray-600 font-medium uppercase tracking-wide">
                 BLOG
               </Link>
            </div>

            <div className="flex items-center">
              <Link href="/" className="text-center">
                <div className="text-xl font-light tracking-wider">
                  <span className="border border-black px-2 py-1">ARTISTIC</span> ELEMENTS
                </div>
              </Link>
            </div>

            <div className="flex items-center space-x-8">
              <Link href="#" className="text-black hover:text-gray-600 font-medium uppercase tracking-wide">
                SHOWROOM
              </Link>
              <Link href="/team" className="text-black hover:text-gray-600 font-medium uppercase tracking-wide">
                OUR TEAM
              </Link>
              <Link href="#" className="text-black hover:text-gray-600 font-medium uppercase tracking-wide">
                CONTACT US
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center mb-16 pt-12">
            <div 
              className="py-16 mb-16"
              style={{
                background: 'linear-gradient(to right, rgba(220, 203, 188, 0.3), rgba(196, 174, 158, 0.25), rgba(155, 133, 117, 0.2))'
              }}
            >
              <h1 className="text-6xl font-script text-black mb-6 font-medium">
                Our Team
              </h1>
            </div>
            
            <div className="max-w-4xl mx-auto mb-16">
              <p className="text-lg text-gray-700 leading-relaxed">
                The Artistic Elements' design team consists of talented and thoughtful designers, project managers, and marketers who provide an exceptional experience. Our combined business, technical, and creative expertise, along with our multi-cultural studio, allows us to address the most demanding projects with innovative solutions and personalized service.
              </p>
            </div>
          </div>

          {/* Our Founders Section */}
          <div className="mb-20">
            <h2 className="text-4xl font-script text-black mb-12 font-medium underline">
              Our Founders
            </h2>
            
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="relative">
                <Image
                  src="/team-photo.jpg"
                  alt="Katya Thompson, Director of Design"
                  width={600}
                  height={800}
                  className="w-full h-auto rounded-lg shadow-lg"
                  quality={95}
                />
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-light text-black mb-2">
                    Katya Thompson
                  </h3>
                  <p className="text-lg text-gray-600 mb-4">
                    Director of Design, RID 12197
                  </p>
                </div>
                
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    Katya Thompson brings a unique blend of technical expertise and artistic vision to her role as Director of Design. With a background in Civil Engineering and a degree in Interior Design from the University of Oklahoma, Katya has built a distinguished career designing retail storefronts for iconic fashion brands globally.
                  </p>
                  
                  <p>
                    Her passion for interior design is evident in every project she undertakes. Katya's Eastern European background and extensive travels have given her a distinctive perspective that allows her to incorporate artistic elements from diverse cultures into her designs.
                  </p>
                  
                  <p>
                    Today, Katya focuses on high-end residential design, creating spaces that reflect her clients' personalities while maintaining the highest standards of craftsmanship and attention to detail. Her ability to blend functionality with aesthetic beauty has made her a sought-after designer in the luxury residential market.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-20">
            <p className="text-lg text-gray-600 mb-8">
              Ready to work with our team?
            </p>
            <Link 
              href="/contact"
              className="inline-block px-8 py-3 text-white font-medium uppercase tracking-wide transition-all duration-300 hover:opacity-90"
              style={{
                background: 'linear-gradient(to right, rgba(220, 203, 188, 1), rgba(196, 174, 158, 1), rgba(155, 133, 117, 1))'
              }}
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
} 