'use client'

import { useEffect, useState } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorTrail from './components/CursorTrail'

function AppContent() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = Math.min(scrollTop / docHeight, 1)
      setScrollProgress(progress)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Dynamic background based on scroll
  const getDynamicBackground = () => {
    const progress = scrollProgress
    
    if (progress < 0.2) {
      return {
        primary: 'rgba(62, 96, 248, 0.1)',
        secondary: 'rgba(30, 74, 97, 0.1)',
        base: 'rgba(10, 10, 15, 1)'
      }
    } else if (progress < 0.4) {
      return {
        primary: 'rgba(79, 112, 255, 0.12)',
        secondary: 'rgba(40, 80, 160, 0.12)',
        base: 'rgba(15, 15, 20, 1)'
      }
    } else if (progress < 0.6) {
      return {
        primary: 'rgba(96, 128, 255, 0.15)',
        secondary: 'rgba(48, 96, 192, 0.15)',
        base: 'rgba(20, 20, 25, 1)'
      }
    } else if (progress < 0.8) {
      return {
        primary: 'rgba(112, 144, 255, 0.18)',
        secondary: 'rgba(64, 112, 224, 0.18)',
        base: 'rgba(25, 25, 30, 1)'
      }
    } else {
      return {
        primary: 'rgba(128, 160, 255, 0.2)',
        secondary: 'rgba(80, 128, 255, 0.2)',
        base: 'rgba(30, 30, 35, 1)'
      }
    }
  }

  const bgColors = getDynamicBackground()

  return (
    <div 
      className="min-h-screen text-white relative transition-all duration-1000 ease-out"
      style={{
        background: `radial-gradient(ellipse at top, ${bgColors.primary} 0%, ${bgColors.base} 50%), linear-gradient(135deg, ${bgColors.base} 0%, ${bgColors.secondary} 50%, ${bgColors.base} 100%)`
      }}
    >
      <CursorTrail />
      <Header />
      <HeroSection />
      <About />
      <Portfolio />
      <Services />
      <Contact />
      <Footer />
      
      {/* Scroll indicator */}
      <div className="fixed bottom-8 right-8 z-40 hidden md:block">
        <div 
          className="w-16 h-16 rounded-full border-4 flex items-center justify-center transition-all duration-300"
          style={{
            borderColor: `${bgColors.primary.replace('0.1', '0.3')}`,
            background: `${bgColors.primary.replace('0.1', '0.05')}`,
            backdropFilter: 'blur(10px)'
          }}
        >
          <div 
            className="w-8 h-8 rounded-full transition-all duration-300"
            style={{
              background: `conic-gradient(from 0deg, ${bgColors.primary.replace('0.1', '0.8')} ${scrollProgress * 360}deg, transparent ${scrollProgress * 360}deg)`
            }}
          />
          <div className="absolute text-xs font-bold text-white">
            {Math.round(scrollProgress * 100)}%
          </div>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}