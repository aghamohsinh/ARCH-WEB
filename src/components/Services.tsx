'use client'

import { motion } from 'framer-motion'
import { Building2, Home, Palette, Zap, Users, Award } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Building2,
      title: 'Commercial Architecture',
      description: 'Innovative commercial spaces that enhance business operations and create lasting impressions.',
      features: ['Office Buildings', 'Retail Spaces', 'Mixed-Use Development']
    },
    {
      icon: Home,
      title: 'Residential Design',
      description: 'Custom residential solutions that reflect your lifestyle and create comfortable living spaces.',
      features: ['Custom Homes', 'Renovations', 'Multi-Family Housing']
    },
    {
      icon: Palette,
      title: 'Interior Design',
      description: 'Complete interior solutions that seamlessly blend functionality with aesthetic appeal.',
      features: ['Space Planning', 'Material Selection', 'Lighting Design']
    },
    {
      icon: Zap,
      title: 'Sustainable Design',
      description: 'Eco-friendly architecture that reduces environmental impact while maximizing efficiency.',
      features: ['Green Building', 'Energy Efficiency', 'LEED Certification']
    },
    {
      icon: Users,
      title: 'Project Management',
      description: 'End-to-end project oversight ensuring timely delivery and quality construction.',
      features: ['Timeline Management', 'Budget Control', 'Quality Assurance']
    },
    {
      icon: Award,
      title: 'Consulting',
      description: 'Expert architectural consulting services for complex projects and design challenges.',
      features: ['Design Review', 'Code Compliance', 'Feasibility Studies']
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0
    }
  }

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-blue-600 uppercase tracking-wider mb-4 font-semibold">
            OUR SERVICES
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive architectural solutions
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From concept to completion, we provide full-service architectural design and consulting 
            to bring your vision to life with expertise and innovation.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group"
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.button 
            className="bg-slate-900 text-white px-8 py-4 rounded-full font-medium hover:bg-slate-800 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Discuss Your Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
