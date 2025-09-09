'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  textColor?: string
  useCustomLogo?: boolean
}

export default function Logo({ 
  className = '', 
  size = 'md', 
  showText = true,
  textColor = 'text-white',
  useCustomLogo = false  // Changed to false to use SVG by default
}: LogoProps) {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16', 
    lg: 'w-20 h-20'
  }

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Logo */}
      <div className={`${sizeClasses[size]} relative`}>
        {useCustomLogo ? (
          /* Custom Logo Image */
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full h-full relative"
          >
            <Image
              src="/images/logo.png"
              alt="Vanguard Architecture Logo"
              fill
              className="object-contain"
              onError={(e) => {
                // If custom logo fails to load, hide it and show fallback
                e.currentTarget.style.display = 'none';
                const parentElement = e.currentTarget.parentElement?.parentElement;
                if (parentElement) {
                  const fallbackElement = parentElement.querySelector('.fallback-logo');
                  if (fallbackElement) {
                    (fallbackElement as HTMLElement).style.display = 'block';
                  }
                }
              }}
            />
          </motion.div>
        ) : null}
        
        {/* Modern Architectural Blueprint Building Logo */}
        <div className={`fallback-logo w-full h-full ${useCustomLogo ? 'hidden' : 'block'}`}>
          <svg 
            viewBox="0 0 64 48" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <motion.g
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            >
              {/* Ground Foundation Line */}
              <motion.line
                x1="2"
                y1="40"
                x2="62"
                y2="40"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              />
              
              {/* Main Building Structure - Level 1 */}
              <motion.rect
                x="12"
                y="24"
                width="20"
                height="16"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              />
              
              {/* Main Building Structure - Level 2 */}
              <motion.rect
                x="16"
                y="16"
                width="16"
                height="8"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              />
              
              {/* Main Building Structure - Level 3 */}
              <motion.rect
                x="20"
                y="8"
                width="12"
                height="8"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              />
              
              {/* Left Wing */}
              <motion.rect
                x="6"
                y="28"
                width="8"
                height="12"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              />
              
              {/* Right Wing Extension */}
              <motion.rect
                x="32"
                y="20"
                width="12"
                height="20"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              />
              
              {/* Right Upper Level */}
              <motion.rect
                x="44"
                y="24"
                width="8"
                height="16"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              />
              
              {/* Architectural Details - Internal Lines */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 1.0 }}
                strokeWidth="1"
              >
                {/* Vertical Division Lines */}
                <line x1="24" y1="8" x2="24" y2="40"/>
                <line x1="28" y1="8" x2="28" y2="40"/>
                <line x1="38" y1="20" x2="38" y2="40"/>
                
                {/* Horizontal Division Lines */}
                <line x1="16" y1="20" x2="32" y2="20"/>
                <line x1="20" y1="12" x2="32" y2="12"/>
                <line x1="6" y1="32" x2="52" y2="32"/>
                <line x1="12" y1="28" x2="44" y2="28"/>
              </motion.g>
              
              {/* Balcony/Terrace Extensions */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 1.2 }}
                strokeWidth="1"
              >
                <line x1="14" y1="24" x2="8" y2="24"/>
                <line x1="30" y1="16" x2="36" y2="16"/>
                <line x1="46" y1="24" x2="52" y2="24"/>
              </motion.g>
              
              {/* Construction Grid Points */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 0.3, delay: 1.4 }}
                fill="currentColor"
              >
                <circle cx="12" cy="24" r="0.8"/>
                <circle cx="32" cy="24" r="0.8"/>
                <circle cx="24" cy="8" r="0.8"/>
                <circle cx="44" cy="24" r="0.8"/>
                <circle cx="6" cy="40" r="0.8"/>
                <circle cx="52" cy="40" r="0.8"/>
              </motion.g>
            </motion.g>
          </svg>
        </div>
      </div>
      
      {/* Company Name */}
      {showText && (
        <motion.span 
          className={`${textSizeClasses[size]} font-bold ${textColor}`}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Vanguard
        </motion.span>
      )}
    </div>
  )
}
