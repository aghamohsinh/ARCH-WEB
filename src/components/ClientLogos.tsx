'use client'

import { motion } from 'framer-motion'

export default function ClientLogos() {
  const logos = [
    { name: 'TechCorp', icon: '⚡' },
    { name: 'Innovate', icon: '✕' },
    { name: 'BuildWise', icon: '〜' },
    { name: 'DesignHub', icon: '❋' },
    { name: 'CityView', icon: '◆' },
    { name: 'ModernSpace', icon: '●' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0
    }
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-gray-500 uppercase tracking-wider mb-4">
            TRUSTED BY LEADING COMPANIES
          </p>
          <h3 className="text-2xl font-bold text-gray-900">
            Partners in Innovation
          </h3>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {logos.map((logo, index) => (
            <motion.div 
              key={index} 
              className="flex items-center justify-center space-x-3 opacity-60 hover:opacity-100 transition-all duration-300 p-4 rounded-lg hover:bg-white hover:shadow-md group"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-2xl text-gray-600 group-hover:text-blue-600 transition-colors">
                {logo.icon}
              </span>
              <span className="text-lg font-medium text-gray-600 group-hover:text-gray-900 transition-colors hidden sm:block">
                {logo.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
