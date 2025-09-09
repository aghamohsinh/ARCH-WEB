'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

export default function Hero() {
  const [backgroundImageError, setBackgroundImageError] = useState(false)

  return (
    <section className="relative min-h-[100svh] md:min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Hero Background with Image Option */}
      <div className="absolute inset-0 z-0">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          {!backgroundImageError && (
            <Image 
              src="/images/hero-background.png" 
              alt="Architecture background"
              fill
              priority
              sizes="100vw"
              className="object-cover"
              onError={() => setBackgroundImageError(true)}
            />
          )}
        </div>
        
        {/* Gradient overlay - More transparent and grey */}
        <div className="w-full h-full bg-gradient-to-br from-gray-900/40 via-slate-800/30 to-gray-900/50 absolute z-10"></div>
        
        {/* Dynamic geometric patterns */}
        <div className="w-full h-full relative overflow-hidden">
          {/* Animated grid pattern */}
          <motion.div 
            className="absolute inset-0 opacity-15 hidden sm:block motion-reduce:hidden"
            style={{
              backgroundImage: `
                linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px),
                linear-gradient(0deg, rgba(255,255,255,0.05) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px'
            }}
            animate={{
              backgroundPositionX: ['0px', '80px'],
              backgroundPositionY: ['0px', '80px']
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          
          {/* Flowing geometric shapes - More subtle */}
          <motion.div 
            className="absolute top-1/4 left-1/4 w-96 h-96 border border-white/5 rounded-full hidden sm:block motion-reduce:hidden"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
              opacity: [0.05, 0.15, 0.05]
            }}
            transition={{ 
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          <motion.div 
            className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-br from-gray-500/10 to-transparent rounded-lg hidden sm:block motion-reduce:hidden"
            animate={{ 
              y: [0, -30, 0],
              rotate: [0, 10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          <motion.div 
            className="absolute bottom-20 left-20 w-48 h-48 border-2 border-white/10 rounded-lg hidden sm:block motion-reduce:hidden"
            animate={{ 
              y: [0, 20, 0],
              rotate: [0, -15, 0]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Floating architectural lines */}
          <motion.div 
            className="absolute top-1/3 left-1/2 w-1 h-32 bg-gradient-to-b from-white/30 to-transparent hidden sm:block motion-reduce:hidden"
            animate={{ 
              scaleY: [1, 1.5, 1],
              opacity: [0.3, 0.7, 0.3]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          <motion.div 
            className="absolute bottom-1/3 right-1/3 w-40 h-1 bg-gradient-to-r from-blue-400/30 to-transparent hidden sm:block motion-reduce:hidden"
            animate={{ 
              scaleX: [1, 1.3, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Hexagonal pattern overlay */}
          <motion.div 
            className="absolute inset-0 opacity-10 hidden sm:block motion-reduce:hidden"
            style={{
              backgroundImage: `
                radial-gradient(circle at 50% 50%, rgba(255,255,255,0.3) 2px, transparent 2px)
              `,
              backgroundSize: '60px 60px',
              backgroundPosition: '0 0, 30px 30px'
            }}
            animate={{
              backgroundPositionX: ['0px', '60px'],
              backgroundPositionY: ['0px', '60px']
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          
          {/* Dynamic triangular elements */}
          <motion.div 
            className="absolute top-1/2 left-10 hidden sm:block motion-reduce:hidden"
            animate={{ 
              rotate: [0, 120, 240, 360],
              scale: [1, 0.8, 1.2, 1]
            }}
            transition={{ 
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="w-0 h-0 border-l-[20px] border-r-[20px] border-b-[35px] border-l-transparent border-r-transparent border-b-white/20"></div>
          </motion.div>
          
          <motion.div 
            className="absolute bottom-1/4 right-20 hidden sm:block motion-reduce:hidden"
            animate={{ 
              rotate: [360, 240, 120, 0],
              scale: [1, 1.3, 0.9, 1]
            }}
            transition={{ 
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="w-0 h-0 border-l-[15px] border-r-[15px] border-b-[26px] border-l-transparent border-r-transparent border-b-blue-400/30"></div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.p 
            className="text-sm text-gray-300 uppercase tracking-wider mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            BUILT TO INSPIRE
          </motion.p>
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Design spaces people love
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Bring your architectural projects to life with a template that puts your work front and
            center. Simple, elegant, and made for creators like you.
          </motion.p>
          <motion.button 
            className="bg-white text-slate-900 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors inline-flex items-center group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get started
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: 1, 
          y: [0, 10, 0] 
        }}
        transition={{
          opacity: { delay: 1, duration: 0.8 },
          y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <div className="w-12 h-20 rounded-full bg-white/10 backdrop-blur-md flex flex-col items-center justify-center">
          <span className="text-white text-xs mb-1">Scroll</span>
          <ChevronDown className="w-4 h-4 text-white" />
        </div>
      </motion.div>
    </section>
  )
}
