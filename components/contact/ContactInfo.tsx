'use client'

import { motion } from 'motion/react'
import { Card, CardContent } from '../ui/card'
import { MessageCircle, Phone, Mail } from 'lucide-react'

export function ContactInfo() {
  const handlePhoneCall = () => {
    window.open('tel:+99891207244', '_self')
  }

  return (
    <Card className="glassmorphism-dark border-[#3E60F8]/20">
      <CardContent className="p-8">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
          <MessageCircle className="w-6 h-6 text-[#3E60F8] mr-3" />
          Tezkor aloqa
        </h3>
        
        <div className="space-y-4">
          <motion.button
            onClick={() => window.open('https://t.me/islomqodiroff', '_blank')}
            whileHover={{ scale: 1.02, x: 5 }}
            whileTap={{ scale: 0.98 }}
            className="w-full p-4 glassmorphism rounded-xl text-white flex items-center space-x-4 hover:bg-[#0088cc]/10 transition-all duration-300"
          >
            <MessageCircle className="w-6 h-6 text-[#0088cc]" />
            <div className="text-left">
              <div className="font-medium">Telegram</div>
              <div className="text-white/70 text-sm">@islomqodiroff</div>
            </div>
          </motion.button>

          <motion.button
            onClick={handlePhoneCall}
            whileHover={{ scale: 1.02, x: 5 }}
            whileTap={{ scale: 0.98 }}
            className="w-full p-4 glassmorphism rounded-xl text-white flex items-center space-x-4 hover:bg-[#3E60F8]/10 transition-all duration-300"
          >
            <Phone className="w-6 h-6 text-[#3E60F8]" />
            <div className="text-left">
              <div className="font-medium">Telefon qiling</div>
              <div className="text-white/70 text-sm">+998 91 207 22 44</div>
            </div>
          </motion.button>

          <motion.div
            whileHover={{ scale: 1.02, x: 5 }}
            className="w-full p-4 glassmorphism rounded-xl text-white flex items-center space-x-4"
          >
            <Mail className="w-6 h-6 text-[#1E4A61]" />
            <div className="text-left">
              <div className="font-medium">Email</div>
              <div className="text-white/70 text-sm">islomqodirov025@gmail.com</div>
            </div>
          </motion.div>
        </div>
      </CardContent>
    </Card>
  )
}