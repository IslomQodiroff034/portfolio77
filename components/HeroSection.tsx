'use client'

import { motion } from 'motion/react'
import { Button } from './ui/button'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { Play, Star, Users, Award, Zap, Camera, Video, MessageCircle, Instagram, Youtube } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function HeroSection() {
  const { t } = useLanguage()
  
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden md:perspective-2000">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1727142073871-d40f5a7c76d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjB3b3Jrc3BhY2UlMjBjaW5lbWF0aWN8ZW58MXx8fHwxNzU1NjYzMjI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Video editing workspace"
          className="w-full h-full object-cover"
        />
        <motion.div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(30, 74, 97, 0.9) 0%, rgba(62, 96, 248, 0.7) 50%, rgba(10, 10, 15, 0.9) 100%)'
          }}
          animate={{ 
            background: [
              'linear-gradient(135deg, rgba(30, 74, 97, 0.9) 0%, rgba(62, 96, 248, 0.7) 50%, rgba(10, 10, 15, 0.9) 100%)',
              'linear-gradient(135deg, rgba(10, 10, 15, 0.9) 0%, rgba(30, 74, 97, 0.8) 50%, rgba(62, 96, 248, 0.7) 100%)',
              'linear-gradient(135deg, rgba(30, 74, 97, 0.9) 0%, rgba(62, 96, 248, 0.7) 50%, rgba(10, 10, 15, 0.9) 100%)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* 3D Floating Objects - Reduced for mobile */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {[...Array(window.innerWidth < 768 ? 6 : 15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, window.innerWidth < 768 ? -30 : -100, 0],
              x: [0, window.innerWidth < 768 ? 15 : 50, 0],
              rotateX: window.innerWidth < 768 ? [0, 180, 0] : [0, 360, 0],
              rotateY: window.innerWidth < 768 ? [0, 90, 0] : [0, 180, 0],
              scale: [1, window.innerWidth < 768 ? 1.2 : 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'easeInOut',
            }}
          >
            {i % 3 === 0 ? (
              <div className="w-2 h-2 md:w-4 md:h-4 bg-gradient-to-r from-[#3E60F8] to-white rounded-full shadow-lg shadow-[#3E60F8]/50" />
            ) : i % 3 === 1 ? (
              <div className="w-3 h-3 md:w-6 md:h-6 bg-gradient-to-r from-[#1E4A61] to-[#3E60F8] rounded-lg rotate-45 shadow-lg shadow-[#1E4A61]/50" />
            ) : (
              <div className="w-2 h-2 md:w-5 md:h-5 border-2 border-white rounded-full shadow-lg shadow-white/30" />
            )}
          </motion.div>
        ))}
      </div>

      {/* Kreativ Social Media Icons - Left Side for Desktop */}
      <div className="absolute left-8 top-1/2 transform -translate-y-1/2 z-20 hidden lg:flex flex-col space-y-6">
        {[
          { icon: MessageCircle, href: 'https://t.me/islomqodiroff', color: '#0088cc', label: 'Telegram' },
          { icon: Instagram, href: 'https://www.instagram.com/islom_qodiroff', color: '#E4405F', label: 'Instagram' },
          { icon: Youtube, href: 'https://www.youtube.com/@islomqodiroff', color: '#FF0000', label: 'YouTube' }
        ].map((social, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -100, rotateZ: -90 }}
            animate={{ opacity: 1, x: 0, rotateZ: 0 }}
            transition={{ duration: 1, delay: 1.5 + index * 0.3 }}
            className="relative group"
          >
            <motion.a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.3,
                rotateY: 15,
                rotateX: 10,
                z: 50
              }}
              whileTap={{ scale: 0.9 }}
              className="w-16 h-16 glassmorphism rounded-2xl flex items-center justify-center border-2 border-white/10 backdrop-blur-xl relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${social.color}30 0%, ${social.color}10 50%, transparent 100%)`,
                boxShadow: `0 8px 25px ${social.color}20`
              }}
            >
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at center, ${social.color}20 0%, transparent 70%)`
                }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0, 0.5, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />
              
              <social.icon 
                className="w-8 h-8 text-white drop-shadow-lg relative z-10" 
              />
              
              {/* Hover Label */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileHover={{ opacity: 1, x: 10 }}
                className="absolute left-full ml-4 px-3 py-2 glassmorphism-dark rounded-lg text-white text-sm whitespace-nowrap"
              >
                {social.label}
              </motion.div>
            </motion.a>
            
            {/* Floating connector line */}
            <motion.div
              className="absolute top-1/2 -right-8 w-8 h-0.5 opacity-30"
              style={{ background: social.color }}
              animate={{
                scaleX: [0, 1, 0],
                opacity: [0, 0.6, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: index * 0.5,
                ease: 'easeInOut'
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Morphing Blob - Smaller on mobile */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-48 h-48 md:w-96 md:h-96 morphing-blob opacity-10 z-10"
        style={{
          background: 'linear-gradient(135deg, #3E60F8 0%, #1E4A61 50%, #FFFFFF 100%)',
          filter: 'blur(20px) md:blur(40px)',
        }}
        animate={{
          scale: [1, 1.2, 0.9, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity, 
          ease: 'easeInOut' 
        }}
      />

      {/* Main content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotateX: -45 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="space-y-6 md:space-y-8"
        >
          {/* Creative Badge */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-flex items-center space-x-3 glassmorphism-dark px-6 py-3 rounded-full mb-8"
          >
            <Camera className="w-5 h-5 text-[#3E60F8]" />
            <span className="text-white font-medium">Qodirov Islom</span>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          </motion.div>

          {/* 3D Icons Grid - Smaller and fewer on mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute inset-0 pointer-events-none hidden md:block"
          >
            {[Video, Camera, Zap].map((Icon, index) => (
              <motion.div
                key={index}
                className="absolute"
                style={{
                  left: `${20 + index * 30}%`,
                  top: `${20 + index * 15}%`,
                }}
                animate={{
                  rotateY: [0, 360],
                  rotateX: [0, 180, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  delay: index * 1.5,
                  ease: 'easeInOut',
                }}
              >
                <div className="w-12 h-12 md:w-16 md:h-16 glassmorphism rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 md:w-8 md:h-8 text-[#3E60F8]" />
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.3, rotateY: -90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="text-4xl md:text-6xl lg:text-8xl xl:text-9xl font-bold leading-tight md:preserve-3d"
          >
            <motion.span 
              className="block text-gradient"
              whileHover={{ 
                scale: window.innerWidth >= 768 ? 1.05 : 1.02,
                rotateX: window.innerWidth >= 768 ? 10 : 0,
                textShadow: '0 10px 20px rgba(62, 96, 248, 0.3)'
              }}
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ 
                backgroundPosition: { duration: 5, repeat: Infinity, ease: 'linear' }
              }}
            >
              {t('hero.creative')}
            </motion.span>
            <motion.span 
              className="block text-white mt-2 md:mt-4"
              whileHover={{ 
                scale: window.innerWidth >= 768 ? 1.05 : 1.02,
                rotateX: window.innerWidth >= 768 ? -10 : 0,
                textShadow: '0 10px 20px rgba(255, 255, 255, 0.2)'
              }}
            >
              {t('hero.video_editor')}
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30, rotateX: -30 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-lg md:text-2xl lg:text-3xl text-white/90 max-w-4xl mx-auto leading-relaxed"
          >
            {t('hero.description')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center"
          >
            <motion.div
              whileHover={{ 
                scale: window.innerWidth >= 768 ? 1.1 : 1.05,
                rotateY: window.innerWidth >= 768 ? 10 : 0,
                rotateX: window.innerWidth >= 768 ? 5 : 0,
                z: 50
              }}
              whileTap={{ scale: 0.95 }}
              className="md:perspective-1000"
            >
              <Button 
                size="lg"
                className="group relative overflow-hidden border-0 px-8 md:px-10 py-4 md:py-6 text-lg md:text-xl text-white"
                style={{
                  background: 'linear-gradient(135deg, #1E4A61 0%, #3E60F8 50%, #3E60F8 100%)',
                  boxShadow: '0 8px 25px rgba(62, 96, 248, 0.3)'
                }}
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/30 via-transparent to-white/30"
                  animate={{ x: ['-200%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                />
                <Play className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3 group-hover:scale-125 transition-transform duration-300" />
                <span className="relative z-10">{t('hero.start_project')}</span>
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ 
                scale: window.innerWidth >= 768 ? 1.1 : 1.05,
                rotateY: window.innerWidth >= 768 ? -10 : 0,
                rotateX: window.innerWidth >= 768 ? 5 : 0
              }}
              whileTap={{ scale: 0.95 }}
              className="md:perspective-1000"
            >
              <Button 
                variant="outline" 
                size="lg"
                className="glassmorphism border-2 border-[#3E60F8] text-white hover:bg-[#3E60F8]/20 hover:text-white px-8 md:px-10 py-4 md:py-6 text-lg md:text-xl backdrop-blur-xl"
                style={{
                  boxShadow: '0 5px 15px rgba(62, 96, 248, 0.2)',
                  background: 'rgba(62, 96, 248, 0.1)'
                }}
                onClick={() => {
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                {t('hero.view_projects')}
              </Button>
            </motion.div>
          </motion.div>

          {/* 3D Stats Cards - Responsive sizing */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="grid grid-cols-3 gap-4 md:gap-8 mt-12 md:mt-20 max-w-2xl md:max-w-3xl mx-auto md:perspective-1000"
          >
            {[
              { icon: Users, number: '80%', text: t('hero.satisfied_clients'), color: '#3E60F8' },
              { icon: Award, number: '15+', text: t('hero.completed_videos'), color: '#1E4A61' },
              { icon: Star, number: '6 oy', text: t('hero.creative_experience'), color: '#FFFFFF' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ rotateY: -45, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.2 + index * 0.15 }}
                whileHover={{ 
                  scale: window.innerWidth >= 768 ? 1.1 : 1.05,
                  rotateY: window.innerWidth >= 768 ? 15 : 0,
                  rotateX: window.innerWidth >= 768 ? 10 : 0,
                  z: 50
                }}
                className="md:preserve-3d responsive-3d"
              >
                <div className="glassmorphism-dark p-4 md:p-6 rounded-xl md:rounded-2xl text-center backface-hidden">
                  <motion.div
                    whileHover={{ 
                      rotateY: window.innerWidth >= 768 ? 360 : 180,
                      scale: window.innerWidth >= 768 ? 1.3 : 1.1
                    }}
                    transition={{ duration: 0.6 }}
                    className="md:preserve-3d"
                  >
                    <stat.icon 
                      className="w-6 h-6 md:w-10 md:h-10 mx-auto mb-2 md:mb-4" 
                      style={{ color: stat.color }}
                    />
                  </motion.div>
                  <motion.div 
                    className="text-xl md:text-3xl font-bold text-white mb-1 md:mb-2"
                    whileHover={{ scale: window.innerWidth >= 768 ? 1.2 : 1.1 }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-white/70 text-xs md:text-sm">{stat.text}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Mobile Social Media Icons - Below stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex lg:hidden justify-center space-x-6 mt-8"
          >
            {[
              { icon: MessageCircle, href: 'https://t.me/islomqodiroff', color: '#0088cc', label: 'Telegram' },
              { icon: Instagram, href: 'https://www.instagram.com/islom_qodiroff', color: '#E4405F', label: 'Instagram' },
              { icon: Youtube, href: 'https://www.youtube.com/@islomqodiroff', color: '#FF0000', label: 'YouTube' }
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30, scale: 0 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.7 + index * 0.1 }}
                whileHover={{ scale: 1.2, rotateZ: 10 }}
                whileTap={{ scale: 0.9 }}
                className="w-14 h-14 glassmorphism rounded-2xl flex items-center justify-center border border-white/10"
                style={{
                  background: `linear-gradient(135deg, ${social.color}30 0%, ${social.color}10 50%, transparent 100%)`,
                  boxShadow: `0 6px 20px ${social.color}30`
                }}
              >
                <social.icon className="w-7 h-7 text-white" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* 3D Scroll Indicator - Hidden on mobile */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 hidden md:block"
      >
        <motion.div
          animate={{ 
            y: [0, 15, 0],
            rotateX: [0, 10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="glassmorphism w-6 h-12 md:w-8 md:h-14 border-2 border-[#3E60F8] rounded-full flex justify-center preserve-3d"
        >
          <motion.div
            animate={{ 
              y: [0, 16, 0],
              opacity: [1, 0, 1]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-3 md:w-2 md:h-4 bg-gradient-to-b from-[#3E60F8] to-white rounded-full mt-2 md:mt-3"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}