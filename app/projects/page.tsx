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

const projects = [
  {
    title: "COASTAL LUXURY",
    location: "Chatham, MA",
    specs: "4,200 Sq.Ft. • 4 bed/3.5 bath",
    image: "/House.jpg",
  },
  {
    title: "MURANO AT PORTOFINO",
    location: "Hyannis, MA", 
    specs: "3,800 Sq.Ft. • 3 bed/3 bath",
    image: "/interior-design-kitchen.jpg",
  },
  {
    title: "PALM BEACH OCEAN VIEW",
    location: "Provincetown, MA",
    specs: "5,100 Sq.Ft. • 5 bed/4.5 bath", 
    image: "/modern-kitchen-design.jpg",
  },
  {
    title: "MIAMI BEACH RESIDENCE",
    location: "Falmouth, MA",
    specs: "3,600 Sq.Ft. • 3 bed/2.5 bath",
    image: "/Kitchen1.jpg",
  },
  {
    title: "COASTAL RETREAT",
    location: "Wellfleet, MA",
    specs: "4,800 Sq.Ft. • 4 bed/3.5 bath",
    image: "/bathroom.jpg",
  },
  {
    title: "LUXURY PENTHOUSE",
    location: "Dennis, MA",
    specs: "3,200 Sq.Ft. • 3 bed/2.5 bath",
    image: "/bedroom.jpg",
  },
]

export default function ProjectsPage() {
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
               <Link href="#" className="text-black hover:text-gray-600 font-medium uppercase tracking-wide">
                 SHOWROOM
               </Link>
               <Link href="#" className="text-black hover:text-gray-600 font-medium uppercase tracking-wide">
                 OUR TEAM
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
              Projects
            </h1>
            <div className="max-w-2xl mx-auto">
              <blockquote className="text-xl italic text-black leading-relaxed">
                <span className="text-4xl opacity-80" style={{ color: 'rgba(220, 203, 188, 1)' }}>"</span>
                You love your home. We help make this love endless.
              </blockquote>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {projects.map((project, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative overflow-hidden mb-6">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={800}
                    height={600}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                    quality={95}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-light tracking-wider uppercase mb-2" style={{ color: 'rgba(220, 203, 188, 1)' }}>
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-1">{project.location}</p>
                  <p className="text-xs text-gray-500">{project.specs}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-20">
            <p className="text-lg text-gray-600 mb-8">
              Ready to start your next project?
            </p>
            <Link 
              href="/contact"
              className="inline-block px-8 py-3 text-white font-medium uppercase tracking-wide transition-all duration-300 hover:opacity-90"
              style={{
                background: 'linear-gradient(to right, rgba(220, 203, 188, 1), rgba(196, 174, 158, 1), rgba(155, 133, 117, 1))'
              }}
            >
              Get Started
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
} 