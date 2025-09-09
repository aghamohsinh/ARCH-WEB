'use client'

import { motion } from 'framer-motion'
import { Calendar, ArrowRight } from 'lucide-react'

const events = [
  {
    id: 1,
    title: 'Presentation of new objectives and entry of new talents',
    date: 'October 4, 2024',
    category: 'Feature event',
    description: 'Join us for an exciting presentation of our new company objectives and meet our talented new team members.',
    image: '/images/event-1.png'
  },
  {
    id: 2,
    title: 'New alliance with leading company',
    date: 'October 15, 2024',
    category: 'Partnership',
    description: 'We are thrilled to announce a strategic partnership that will enhance our capabilities and service offerings.',
    image: '/images/event-2.png'
  },
  {
    id: 3,
    title: 'Extension program',
    date: 'November 8, 2024',
    category: 'Program',
    description: 'Learn about our new extension program designed to expand our reach and impact in the architectural community.',
    image: '/images/event-3.png'
  }
]

export default function RecentEvents() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Recent events
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Check Out Our Latest Projects
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-gray-900 font-medium hover:text-gray-700 transition-colors inline-flex items-center"
          >
            See more
            <ArrowRight className="ml-2 w-4 h-4" />
          </motion.button>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              {/* Event Image */}
              <div className="relative h-48 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">Event Image</span>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-white text-gray-900 px-3 py-1 rounded-full text-xs font-medium">
                    {event.category}
                  </span>
                </div>
              </div>

              {/* Event Content */}
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  {event.date}
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors">
                  {event.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
