'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Logo from './Logo'

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50 h-14 pt-[env(safe-area-inset-top)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
        <motion.div 
          className="flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Logo size="sm" />
        </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="#projects" className="text-gray-300 hover:text-white transition-colors text-sm md:text-[13px]">
              Projects
            </a>
            <a href="#contact" className="text-gray-300 hover:text-white transition-colors text-sm md:text-[13px]">
              Contact
            </a>
            <a href="#services" className="text-gray-300 hover:text-white transition-colors text-sm md:text-[13px]">
              Services
            </a>
            <a href="#about" className="text-gray-300 hover:text-white transition-colors text-sm md:text-[13px]">
              About Us
            </a>
            <a href="#blog" className="text-gray-300 hover:text-white transition-colors text-sm md:text-[13px]">
              Blog
            </a>
          </div>

          {/* Contact Button */}
          <div className="hidden md:block">
            <button className="bg-white text-slate-900 px-4 py-1 rounded-full font-medium hover:bg-gray-100 transition-colors text-xs">
              Contact us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-2 border-t border-slate-700">
            <div className="flex flex-col space-y-2">
              <a href="#projects" className="text-gray-300 hover:text-white transition-colors text-sm">
                Projects
              </a>
              <a href="#contact" className="text-gray-300 hover:text-white transition-colors text-sm">
                Contact
              </a>
              <a href="#services" className="text-gray-300 hover:text-white transition-colors text-sm">
                Services
              </a>
              <a href="#about" className="text-gray-300 hover:text-white transition-colors text-sm">
                About Us
              </a>
              <a href="#blog" className="text-gray-300 hover:text-white transition-colors text-sm">
                Blog
              </a>
              <button className="bg-white text-slate-900 px-4 py-1 rounded-full font-medium hover:bg-gray-100 transition-colors w-fit text-xs">
                Contact us
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
