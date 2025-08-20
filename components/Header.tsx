'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Button } from './ui/button'
import { Menu, X, Play, Film, Award, Phone, User, FolderOpen, Globe } from 'lucide-react'
import exampleImage from 'figma:asset/4fe4eb53a4762d0abe279f1a72a6e9128f71535a.png'
import { useLanguage } from '../context/LanguageContext'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = Math.min(scrollTop / docHeight, 1)
      
      setIsScrolled(scrollTop > 50)
      setScrollProgress(progress)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Dynamic colors based on scroll
  const getDynamicColors = () => {
    const progress = scrollProgress
    
    if (progress < 0.2) {
      return {
        primary: '#3E60F8',
        secondary: '#1E4A61',
        accent: '#FFFFFF'
      }
    } else if (progress < 0.4) {
      return {
        primary: '#4F70FF',
        secondary: '#2850A0', 
        accent: '#F0F8FF'
      }
    } else if (progress < 0.6) {
      return {
        primary: '#6080FF',
        secondary: '#3060C0',
        accent: '#E0F0FF'
      }
    } else if (progress < 0.8) {
      return {
        primary: '#7090FF',
        secondary: '#4070E0',
        accent: '#D0E8FF'
      }
    } else {
      return {
        primary: '#80A0FF',
        secondary: '#5080FF',
        accent: '#C0E0FF'
      }
    }
  }

  const colors = getDynamicColors()

  const navItems = [
    { name: t('nav.home'), href: '#home', icon: Play },
    { name: t('nav.about'), href: '#about', icon: User },
    { name: t('nav.portfolio'), href: '#portfolio', icon: FolderOpen },
    { name: t('nav.services'), href: '#services', icon: Award },
    { name: t('nav.contact'), href: '#contact', icon: Phone },
  ]

  const languages = [
    { code: 'uz' as const, name: 'O\'zbek', flag: '🇺🇿' },
    { code: 'ru' as const, name: 'Русский', flag: '🇷🇺' },
    { code: 'en' as const, name: 'English', flag: '🇺🇸' }
  ]

  return (
    <motion.header
      initial={{ y: -100, rotateX: -90 }}
      animate={{ y: 0, rotateX: 0 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'glassmorphism backdrop-blur-xl border-b shadow-2xl' 
          : 'bg-transparent'
      }`}
      style={{
        background: isScrolled 
          ? `linear-gradient(135deg, ${colors.secondary}15 0%, ${colors.primary}10 50%, ${colors.accent}05 100%)`
          : 'transparent',
        borderBottomColor: isScrolled ? `${colors.primary}30` : 'transparent',
        boxShadow: isScrolled ? `0 8px 32px ${colors.primary}20` : 'none'
      }}
    >
      {/* Progress Bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-1 rounded-full"
        style={{
          background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary}, ${colors.accent})`,
          width: `${scrollProgress * 100}%`,
          boxShadow: `0 0 10px ${colors.primary}60`
        }}
        initial={{ width: 0 }}
        animate={{ width: `${scrollProgress * 100}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <motion.div
            whileHover={{ 
              scale: 1.05, 
              rotateY: 5,
            }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-3 perspective-1000"
          >
            {/* Profile Image */}
            <motion.div
              className="relative"
              whileHover={{ 
                rotateY: 180,
                scale: 1.1
              }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#3E60F8] shadow-lg relative">
                <motion.img
                  src={exampleImage}
                  alt="Qodirov Islom"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-50" />
              </div>
              <div 
                className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white"
                style={{ background: colors.primary }}
              />
            </motion.div>
            
            <div className="flex flex-col">
              <motion.span 
                className="text-lg md:text-xl font-bold text-white"
                whileHover={{ 
                  scale: 1.05,
                  color: colors.primary
                }}
              >
                Qodirov Islom
              </motion.span>
              <span className="text-xs text-white/70">{t('hero.video_editor')}</span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6 xl:space-x-8">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -30, rotateX: -90 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.1,
                  y: -5,
                  rotateX: 10,
                  textShadow: `0 5px 15px ${colors.primary}50`
                }}
                className="text-white transition-all duration-300 flex items-center space-x-2 relative group perspective-1000"
                style={{
                  ':hover': {
                    color: colors.primary
                  }
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = colors.primary
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'white'
                }}
              >
                <motion.div
                  whileHover={{ rotateY: 180, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className="preserve-3d"
                >
                  <item.icon className="w-5 h-5" />
                </motion.div>
                <span className="relative">
                  {item.name}
                  <motion.span 
                    className="absolute bottom-0 left-0 h-1 rounded-full"
                    style={{
                      background: `linear-gradient(to right, ${colors.secondary}, ${colors.primary}, ${colors.accent})`
                    }}
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </span>
              </motion.a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center space-x-3">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <motion.button
                  whileHover={{ scale: 1.1, rotateY: 15 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full glassmorphism flex items-center justify-center border border-[#3E60F8]/30"
                >
                  <Globe className="w-5 h-5 text-white" />
                </motion.button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="glassmorphism-dark border-[#3E60F8]/30">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className="flex items-center space-x-3 text-white hover:bg-[#3E60F8]/20"
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <span className={language === lang.code ? 'font-bold' : ''}>{lang.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Contact Button - Hidden on mobile */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="hidden md:block"
            >
              <Button 
                className="relative overflow-hidden group border-0 text-white px-6 py-3"
                style={{
                  background: `linear-gradient(135deg, ${colors.secondary} 0%, ${colors.primary} 50%, ${colors.primary} 100%)`,
                  boxShadow: `0 8px 25px ${colors.primary}40`
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px) rotateX(10deg)'
                  e.currentTarget.style.boxShadow = `0 15px 35px ${colors.primary}60`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) rotateX(0deg)'
                  e.currentTarget.style.boxShadow = `0 8px 25px ${colors.primary}40`
                }}
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to right, ${colors.accent}20, transparent, ${colors.accent}20)`
                  }}
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
                <span className="relative z-10">{t('nav.contact_us')}</span>
              </Button>
            </motion.div>

            {/* Mobile menu button */}
            <motion.button
              className="lg:hidden text-white p-2 rounded-lg"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileHover={{ scale: 1.1, rotateZ: 10 }}
              whileTap={{ scale: 0.9 }}
              style={{
                background: isMenuOpen 
                  ? `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`
                  : `${colors.primary}20`
              }}
            >
              <motion.div
                animate={{ rotateZ: isMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0, rotateX: -90 }}
            animate={{ opacity: 1, height: 'auto', rotateX: 0 }}
            exit={{ opacity: 0, height: 0, rotateX: -90 }}
            transition={{ duration: 0.5 }}
            className="lg:hidden pb-6"
          >
            <motion.div 
              className="glassmorphism-dark rounded-2xl p-6 space-y-4"
              style={{
                background: `linear-gradient(135deg, ${colors.secondary}15 0%, ${colors.primary}10 50%, ${colors.accent}05 100%)`,
                borderColor: `${colors.primary}30`
              }}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ x: 10, scale: 1.05 }}
                  className="text-white transition-all duration-300 flex items-center space-x-3 p-3 rounded-lg"
                  style={{
                    ':hover': {
                      background: `${colors.primary}10`,
                      color: colors.primary
                    }
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${colors.primary}10`
                    e.currentTarget.style.color = colors.primary
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.color = 'white'
                  }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </motion.a>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.4 }}
              >
                <Button 
                  className="w-full text-white border-0 mt-4 py-4"
                  style={{
                    background: `linear-gradient(135deg, ${colors.secondary} 0%, ${colors.primary} 100%)`,
                    boxShadow: `0 8px 25px ${colors.primary}40`
                  }}
                  onClick={() => {
                    setIsMenuOpen(false)
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  {t('nav.contact_us')}
                </Button>
              </motion.div>
            </motion.div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  )
}