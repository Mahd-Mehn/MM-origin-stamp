import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-dark-900/80 backdrop-blur-lg' : 'bg-transparent'
    }`}>
      <div className="w-full max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-white">OriginStamp</span>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-gray-300 hover:text-white transition-all duration-200 hover:scale-110">Features</a>
          <a href="#technology" className="text-gray-300 hover:text-white transition-all duration-200 hover:scale-110">Technology</a>
          <a href="#use-cases" className="text-gray-300 hover:text-white transition-all duration-200 hover:scale-110">Use Cases</a>
          <a href="#contact" className="text-gray-300 hover:text-white transition-all duration-200 hover:scale-110">Contact</a>
        </div>

        <div className="flex items-center space-x-4">
          <button className="hidden md:block px-4 py-2 text-white hover:text-primary-500 transition-all duration-200 hover:scale-105">
            Docs
          </button>
          <button className="px-6 py-2 bg-gradient-to-r from-primary-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-primary-500/50 hover:scale-105 active:scale-95 transition-all duration-200">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  )
}
