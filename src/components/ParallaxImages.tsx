'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

export default function ParallaxImages() {
  const containerRef = useRef(null)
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
            className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Replace this div with your actual image */}
            <Image 
              src="/images/architecture-1.png" 
              alt="Modern architectural design"
              fill
              className="object-cover"
              onError={(e) => {
                // Hide image if it doesn't exist, show geometric background instead
                e.currentTarget.style.display = 'none';
                const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                if (nextElement) {
                  nextElement.style.display = 'flex';
                }
              }}
            />
            <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
              <span className="text-gray-600 text-lg font-medium">Add: architecture-1.png</span>
            </div>
          </motion.div>

          {/* Image 2 - Fast parallax */}
          <motion.div
            style={{ y: y2 }}
            className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image 
              src="/images/architecture-2.png" 
              alt="Contemporary building exterior"
              fill
              className="object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                if (nextElement) {
                  nextElement.style.display = 'flex';
                }
              }}
            />
            <div className="w-full h-full bg-gradient-to-br from-blue-300 to-blue-400 flex items-center justify-center">
              <span className="text-white text-lg font-medium">Add: architecture-2.png</span>
            </div>
          </motion.div>

          {/* Image 3 - Medium parallax */}
          <motion.div
            style={{ y: y3 }}
            className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image 
              src="/images/architecture-3.png" 
              alt="Interior design showcase"
              fill
              className="object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                if (nextElement) {
                  nextElement.style.display = 'flex';
                }
              }}
            />
            <div className="w-full h-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center">
              <span className="text-gray-700 text-lg font-medium">Add: architecture-3.png</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating geometric elements that respond to scroll */}
      <motion.div
        style={{ y: y1, rotate: useTransform(scrollYProgress, [0, 1], [0, 180]) }}
        className="absolute top-20 left-10 w-32 h-32 border-2 border-blue-500/30 rounded-lg"
      />
      
      <motion.div
        style={{ y: y2, scale: useTransform(scrollYProgress, [0, 1], [1, 1.5]) }}
        className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full"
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
