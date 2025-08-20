'use client'

import { motion } from 'motion/react'
import { Video } from 'lucide-react'

export function ContactCTA() {
  return (
    <motion.div
      className="glassmorphism-dark p-6 rounded-2xl text-center"
      whileHover={{ scale: 1.02 }}
    >
      <Video className="w-12 h-12 text-[#3E60F8] mx-auto mb-4" />
      <h4 className="text-xl font-bold text-white mb-2">
        Professional video xizmat!
      </h4>
      <p className="text-white/70 mb-4">
        Bepul maslahat va loyiha baholash
      </p>
      <motion.button
        onClick={() => window.open('https://t.me/islomqodiroff', '_blank')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-6 py-3 rounded-xl text-white font-medium"
        style={{
          background: 'linear-gradient(135deg, #0088cc 0%, #005577 100%)',
          boxShadow: '0 6px 20px rgba(0, 136, 204, 0.4)'
        }}
      >
        Hoziroq boshlaylik
      </motion.button>
    </motion.div>
  )
}