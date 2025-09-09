'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const faqs = [
  {
    id: 1,
    question: "How can I start a project with Vanguard?",
    answer: "Getting started is simple! Contact us through our website or give us a call to schedule a free consultation. We'll discuss your vision, requirements, and budget to create a customized plan for your project."
  },
  {
    id: 2,
    question: "What services does the studio offer?",
    answer: "We offer a comprehensive range of architectural services including residential design, commercial architecture, interior design, urban planning, sustainable design solutions, and project management from concept to completion."
  },
  {
    id: 3,
    question: "How long does it take to complete a project?",
    answer: "Project timelines vary depending on scope and complexity. Residential projects typically take 6-12 months, while larger commercial projects may take 12-24 months. We'll provide a detailed timeline during our initial consultation."
  },
  {
    id: 4,
    question: "Do you offer advice on sustainable design?",
    answer: "Absolutely! Sustainability is at the core of our design philosophy. We specialize in eco-friendly materials, energy-efficient systems, LEED certification, and innovative green building technologies to minimize environmental impact."
  }
]

export default function FAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (id: number) => {
    setOpenFaq(openFaq === id ? null : id)
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Frequently asked questions
          </motion.h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="border border-gray-200 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(faq.id)}
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openFaq === faq.id ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </div>
              </button>
              
              <motion.div
                initial={false}
                animate={{
                  height: openFaq === faq.id ? 'auto' : 0,
                  opacity: openFaq === faq.id ? 1 : 0
                }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
