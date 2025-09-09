'use client'

import { motion } from 'framer-motion'
import { Compass, Lightbulb, Users } from 'lucide-react'

const features = [
  {
    icon: Compass,
    title: 'Expert Team',
    description: 'Our team of skilled architects and designers bring decades of experience to every project.'
  },
  {
    icon: Lightbulb,
    title: 'Innovative Design',
    description: 'We push boundaries with creative solutions that blend form and function seamlessly.'
  },
  {
    icon: Users,
    title: 'Client-Centered',
    description: 'Your vision is our priority. We collaborate closely to bring your dreams to life.'
  }
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Essential aspects driving our success
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            We believe architecture is more than just buildings—it&apos;s about crafting spaces
            that inspire and elevate everyday experiences. With a commitment to innovation,
            sustainability, and precision, we bring your ideas to life while enhancing
            functionality and aesthetics. Our team of dedicated architects and designers is here
            to turn your unique vision into a tangible masterpiece.
          </motion.p>
        </div>

        {/* Features Grid */}
        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, staggerChildren: 0.2 }}
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-slate-900 rounded-full flex items-center justify-center">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
