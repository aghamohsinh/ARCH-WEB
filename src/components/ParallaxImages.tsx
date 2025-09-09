'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'

export default function ParallaxImages() {
  const containerRef = useRef(null)
  const [imageErrors, setImageErrors] = useState({ img1: false, img2: false, img3: false })
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Transform values for parallax effect
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -25])

  return (
    <section ref={containerRef} className="relative py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Image 1 - Slow parallax */}
          <motion.div
            style={{ y: y1 }}
            className="relative aspect-[4/3] md:aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl"
          >
            {!imageErrors.img1 && (
              <Image 
                src="/images/architecture-1.png" 
                alt="Modern architectural design"
                fill
                sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                className="object-cover"
                onError={() => setImageErrors(prev => ({ ...prev, img1: true }))}
              />
            )}
            {imageErrors.img1 && (
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                <span className="text-gray-600 text-lg font-medium">Add: architecture-1.png</span>
              </div>
            )}
          </motion.div>

          {/* Image 2 - Fast parallax */}
          <motion.div
            style={{ y: y2 }}
            className="relative aspect-[4/3] md:aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl"
          >
            {!imageErrors.img2 && (
              <Image 
                src="/images/architecture-2.png" 
                alt="Contemporary building exterior"
                fill
                sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                className="object-cover"
                onError={() => setImageErrors(prev => ({ ...prev, img2: true }))}
              />
            )}
            {imageErrors.img2 && (
              <div className="w-full h-full bg-gradient-to-br from-blue-300 to-blue-400 flex items-center justify-center">
                <span className="text-white text-lg font-medium">Add: architecture-2.png</span>
              </div>
            )}
          </motion.div>

          {/* Image 3 - Medium parallax */}
          <motion.div
            style={{ y: y3 }}
            className="relative aspect-[4/3] md:aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl"
          >
            {!imageErrors.img3 && (
              <Image 
                src="/images/architecture-3.png" 
                alt="Interior design showcase"
                fill
                sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                className="object-cover"
                onError={() => setImageErrors(prev => ({ ...prev, img3: true }))}
              />
            )}
            {imageErrors.img3 && (
              <div className="w-full h-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center">
                <span className="text-gray-700 text-lg font-medium">Add: architecture-3.png</span>
              </div>
            )}
          </motion.div>
        </div>
      </div>
      
      {/* Floating geometric elements that respond to scroll */}
      <motion.div
        style={{ y: y1, rotate: useTransform(scrollYProgress, [0, 1], [0, 180]) }}
        className="absolute top-20 left-10 w-32 h-32 border-2 border-blue-500/30 rounded-lg hidden sm:block motion-reduce:hidden"
      />
      
      <motion.div
        style={{ y: y2, scale: useTransform(scrollYProgress, [0, 1], [1, 1.5]) }}
        className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full hidden sm:block motion-reduce:hidden"
      />
    </section>
  )
}

// How to add real images:
// 1. Create a 'public/images' folder in your project root
// 2. Add your architecture images to that folder
// 3. Replace the placeholder divs with img tags like:
//    <img src="/images/your-image.jpg" alt="Description" className="w-full h-full object-cover" />
// 4. Supported formats: .png, .jpg, .jpeg, .webp, .svg
