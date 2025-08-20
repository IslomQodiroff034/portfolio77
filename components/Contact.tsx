'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { ContactForm } from './contact/ContactForm'
import { ContactInfo } from './contact/ContactInfo'
import { WorkHours } from './contact/WorkHours'
import { ContactCTA } from './contact/ContactCTA'
import { ContactBackground } from './contact/ContactBackground'

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden">
      <ContactBackground />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: -20 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8"
            whileHover={{ 
              scale: window.innerWidth >= 768 ? 1.05 : 1.02,
              rotateY: window.innerWidth >= 768 ? 5 : 0
            }}
          >
            <span className="text-gradient">
              Biz bilan bog'laning
            </span>
          </motion.h2>
          <motion.p 
            className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Sizning video loyihangiz uchun biz bilan bog'laning. Professional xizmat kafolatlanadi!
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <ContactForm />
          
          <div className="space-y-8">
            <ContactInfo />
            <WorkHours />
            <ContactCTA />
          </div>
        </div>
      </div>
    </section>
  )
}