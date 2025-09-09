'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Calendar, MapPin, Users } from 'lucide-react'
import Image from 'next/image'

const projects = [
  {
    id: 1,
    title: 'Modern Residential Complex',
    category: 'Residential',
    location: 'Downtown District',
    year: '2024',
    image: '/images/project-1.png',
    description: 'A contemporary residential development featuring sustainable design principles and modern living spaces.',
    area: '15,000 sq ft',
    client: 'Urban Living Corp',
    features: ['Smart Home Integration', 'Solar Panels', 'Green Roof', 'Energy Efficient']
  },
  {
    id: 2,
    title: 'Corporate Headquarters',
    category: 'Corporate',
    location: 'Business District',
    year: '2023',
    image: '/images/project-2.png',
    description: 'Innovative office building design that promotes collaboration and productivity in a modern workspace.',
    area: '45,000 sq ft',
    client: 'TechFlow Industries',
    features: ['Open Concept', 'Natural Lighting', 'Flexible Spaces', 'Wellness Areas']
  },
  {
    id: 3,
    title: 'Cultural Arts Center',
    category: 'Cultural',
    location: 'Arts Quarter',
    year: '2023',
    image: '/images/project-3.png',
    description: 'Dynamic cultural space designed to inspire creativity and community engagement through architecture.',
    area: '25,000 sq ft',
    client: 'City Arts Foundation',
    features: ['Exhibition Halls', 'Performance Space', 'Interactive Galleries', 'Community Studios']
  },
  {
    id: 4,
    title: 'Sustainable Offices',
    category: 'Corporate',
    location: 'Green Valley',
    year: '2024',
    image: '/images/project-4.png',
    description: 'Eco-friendly office complex with LEED certification and innovative green building technologies.',
    area: '35,000 sq ft',
    client: 'EcoTech Solutions',
    features: ['LEED Certified', 'Green Technologies', 'Zero Waste', 'Renewable Energy']
  },
  {
    id: 5,
    title: 'Luxury Villa Estate',
    category: 'Residential',
    location: 'Hillside Heights',
    year: '2023',
    image: '/images/project-5.png',
    description: 'Exclusive residential estate combining luxury living with architectural excellence and natural beauty.',
    area: '8,500 sq ft',
    client: 'Private Residence',
    features: ['Infinity Pool', 'Wine Cellar', 'Home Theater', 'Panoramic Views']
  },
  {
    id: 6,
    title: 'Educational Complex',
    category: 'Institutional',
    location: 'University District',
    year: '2024',
    image: '/images/project-6.png',
    description: 'State-of-the-art educational facility designed to inspire learning and innovation.',
    area: '25,000 sq ft',
    client: 'Metropolitan University',
    features: ['Smart Classrooms', 'Research Labs', 'Collaborative Spaces', 'Outdoor Learning']
  }
]

const categories = ['All', 'Cultural', 'Corporate', 'Residential', 'Institutional']

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Showcase of excellence
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Check Out Our Latest Projects
          </motion.p>
        </div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <button
              key={category}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                index === 0
                  ? 'bg-gray-900 text-white shadow-lg'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:border-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={project.image} 
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    // Fallback to placeholder if image doesn't exist
                    e.currentTarget.style.display = 'none';
                    const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                    if (nextElement) {
                      nextElement.style.display = 'flex';
                    }
                  }}
                />
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 hidden items-center justify-center">
                  <span className="text-gray-500 text-sm">Add: {project.image.split('/').pop()}</span>
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />
                <div className="absolute top-4 left-4">
                  <span className="bg-white text-gray-900 px-3 py-1 rounded-full text-xs font-medium">
                    {project.category}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <button className="bg-white text-gray-900 p-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Project Meta */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin className="w-4 h-4 mr-2" />
                    {project.location}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-2" />
                    {project.year}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Users className="w-4 h-4 mr-2" />
                    {project.client}
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.features.slice(0, 2).map((feature) => (
                    <span
                      key={feature}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                    >
                      {feature}
                    </span>
                  ))}
                  {project.features.length > 2 && (
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                      +{project.features.length - 2} more
                    </span>
                  )}
                </div>

                {/* Area */}
                <div className="text-lg font-semibold text-gray-900">
                  {project.area}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <button className="inline-flex items-center px-8 py-4 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl">
            View All Projects
            <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
