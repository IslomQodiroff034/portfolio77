'use client'

import { motion } from 'motion/react'
import { 
  MessageCircle, 
  Instagram, 
  Youtube, 
  Phone, 
  Mail,
  Heart,
  Video
} from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'Telegram',
      icon: MessageCircle,
      href: 'https://t.me/islomqodiroff',
      color: '#0088cc'
    },
    {
      name: 'Instagram', 
      icon: Instagram,
      href: 'https://www.instagram.com/islom_qodiroff',
      color: '#E4405F'
    },
    {
      name: 'YouTube',
      icon: Youtube,
      href: 'https://www.youtube.com/@islomqodiroff',
      color: '#FF0000'
    }
  ]

  const quickLinks = [
    { name: 'Men haqimda', href: '#about' },
    { name: 'Loyihalar', href: '#portfolio' },
    { name: 'Xizmatlar', href: '#services' },
    { name: 'Biz bilan bog\'laning', href: '#contact' }
  ]

  return (
    <footer className="relative py-16 md:py-20 overflow-hidden border-t border-[#3E60F8]/20">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          className="w-full h-full opacity-20"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(62, 96, 248, 0.1) 0%, transparent 50%), linear-gradient(135deg, rgba(30, 74, 97, 0.05) 0%, rgba(62, 96, 248, 0.05) 100%)'
          }}
          animate={{
            background: [
              'radial-gradient(ellipse at center, rgba(62, 96, 248, 0.1) 0%, transparent 50%)',
              'radial-gradient(ellipse at top, rgba(30, 74, 97, 0.1) 0%, transparent 50%)',
              'radial-gradient(ellipse at center, rgba(62, 96, 248, 0.1) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* 3D Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(window.innerWidth < 768 ? 3 : 6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
            animate={{
              rotateX: [0, window.innerWidth < 768 ? 180 : 360, 0],
              rotateY: [0, window.innerWidth < 768 ? 90 : 180, window.innerWidth < 768 ? 180 : 360],
              scale: [1, window.innerWidth < 768 ? 1.1 : 1.2, 1],
              opacity: [0.1, window.innerWidth < 768 ? 0.3 : 0.5, 0.1],
            }}
            transition={{
              duration: 10 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 2,
              ease: 'easeInOut',
            }}
          >
            <div 
              className="w-3 h-3 md:w-6 md:h-6 rounded-full"
              style={{
                background: i % 2 === 0 
                  ? 'linear-gradient(135deg, #3E60F8, #1E4A61)' 
                  : 'linear-gradient(135deg, #1E4A61, #FFFFFF)',
                filter: 'blur(1px)',
              }}
            />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotateX: -30 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 mb-6"
            >
              <motion.div 
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #1E4A61 0%, #3E60F8 50%, #FFFFFF 100%)',
                  boxShadow: '0 10px 30px rgba(62, 96, 248, 0.3)'
                }}
                animate={{ 
                  rotateY: [0, 360],
                }}
                transition={{ 
                  duration: 8, 
                  repeat: Infinity, 
                  ease: 'linear' 
                }}
              >
                <Video className="w-7 h-7 text-white drop-shadow-lg" />
              </motion.div>
              
              <div>
                <motion.h3 
                  className="text-2xl font-bold"
                  style={{
                    background: 'linear-gradient(135deg, #3E60F8 0%, #FFFFFF 50%, #1E4A61 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  Qodirov Islom
                </motion.h3>
                <p className="text-white/70">Kreativ Videomontajchi</p>
              </div>
            </motion.div>
            
            <motion.p 
              className="text-white/80 leading-relaxed text-lg mb-6 max-w-md"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Kreativ video editing xizmatlarini taqdim etuvchi. Sizning g'oyalaringizni jonli videolarga aylantiramiz.
            </motion.p>

            {/* Social Media Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0, rotateY: -90 }}
                  whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{
                    scale: window.innerWidth >= 768 ? 1.2 : 1.1,
                    rotateY: window.innerWidth >= 768 ? 15 : 5,
                    boxShadow: `0 8px 20px ${social.color}40`,
                  }}
                  whileTap={{ scale: 0.9 }}
                  viewport={{ once: true }}
                  className="w-12 h-12 glassmorphism rounded-xl flex items-center justify-center border border-white/10 transition-all duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${social.color}20 0%, ${social.color}10 50%, transparent 100%)`,
                  }}
                >
                  <social.icon className="w-5 h-5 text-white" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold text-white mb-6">Tezkor havolalar</h4>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ x: 5, color: '#3E60F8' }}
                  viewport={{ once: true }}
                  className="block text-white/70 hover:text-[#3E60F8] transition-colors duration-300"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold text-white mb-6">Aloqa</h4>
            <div className="space-y-4">
              <motion.a
                href="tel:+99891207244"
                whileHover={{ x: 5, scale: 1.02 }}
                className="flex items-center space-x-3 text-white/70 hover:text-[#3E60F8] transition-colors duration-300"
              >
                <Phone className="w-5 h-5" />
                <span>+998 91 207 22 44</span>
              </motion.a>
              
              <motion.a
                href="mailto:islomqodirov025@gmail.com"
                whileHover={{ x: 5, scale: 1.02 }}
                className="flex items-center space-x-3 text-white/70 hover:text-[#3E60F8] transition-colors duration-300"
              >
                <Mail className="w-5 h-5" />
                <span>islomqodirov025@gmail.com</span>
              </motion.a>
              
              <motion.div
                whileHover={{ x: 5, scale: 1.02 }}
                className="flex items-center space-x-3 text-white/70"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Dushanba-Shanba: 9:00-19:00</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-[#3E60F8]/20"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <motion.p 
              className="text-white/60 text-center md:text-left"
              whileHover={{ scale: 1.02 }}
            >
              © {currentYear} Qodirov Islom. Barcha huquqlar himoyalangan.
            </motion.p>
            
            <motion.div 
              className="flex items-center space-x-2 text-white/60"
              whileHover={{ scale: 1.05 }}
            >
              <span>Kreativ videomontajchi</span>
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  ease: 'easeInOut' 
                }}
              >
                <Heart className="w-4 h-4 text-red-400" />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}