'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Circle } from 'lucide-react'

interface TrailPoint {
  x: number
  y: number
  id: number
  isRecording?: boolean
}

export default function CursorTrail() {
  const [trail, setTrail] = useState<TrailPoint[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)
  const [isRecording, setIsRecording] = useState(true)

  useEffect(() => {
    // Check if mobile
    setIsMobile(window.innerWidth < 768)

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    // Toggle recording state
    const interval = setInterval(() => {
      setIsRecording(prev => !prev)
    }, 1500)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    // Don't show on mobile
    if (isMobile) return

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      
      // Add new trail point
      const newPoint: TrailPoint = {
        x: e.clientX,
        y: e.clientY,
        id: Date.now() + Math.random(),
        isRecording: isRecording
      }

      setTrail(prevTrail => {
        const updatedTrail = [...prevTrail, newPoint]
        // Keep only last 8 points for performance
        return updatedTrail.slice(-8)
      })
    }

    const handleMouseLeave = () => {
      setTrail([])
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [isMobile, isRecording])

  // Clean up old trail points
  useEffect(() => {
    const interval = setInterval(() => {
      setTrail(prevTrail => 
        prevTrail.filter(point => Date.now() - point.id < 800)
      )
    }, 100)

    return () => clearInterval(interval)
  }, [])

  if (isMobile) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Main REC Cursor */}
      <motion.div
        className="fixed z-50 flex items-center justify-center"
        style={{
          left: mousePosition.x - 20,
          top: mousePosition.y - 20,
        }}
        animate={{
          scale: isRecording ? [1, 1.1, 1] : [1, 0.9, 1],
        }}
        transition={{
          duration: 0.8,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        {/* REC Circle */}
        <motion.div
          className="relative w-10 h-10 rounded-full border-2 border-white backdrop-blur-sm flex items-center justify-center"
          style={{
            background: isRecording 
              ? 'linear-gradient(135deg, #ff0000 0%, #cc0000 100%)' 
              : 'linear-gradient(135deg, rgba(255, 0, 0, 0.3) 0%, rgba(204, 0, 0, 0.3) 100%)',
            boxShadow: isRecording 
              ? '0 0 20px rgba(255, 0, 0, 0.8), inset 0 0 20px rgba(255, 255, 255, 0.2)'
              : '0 0 15px rgba(255, 0, 0, 0.4), inset 0 0 15px rgba(255, 255, 255, 0.1)'
          }}
          animate={{
            boxShadow: isRecording ? [
              '0 0 20px rgba(255, 0, 0, 0.8), inset 0 0 20px rgba(255, 255, 255, 0.2)',
              '0 0 30px rgba(255, 0, 0, 1), inset 0 0 30px rgba(255, 255, 255, 0.3)',
              '0 0 20px rgba(255, 0, 0, 0.8), inset 0 0 20px rgba(255, 255, 255, 0.2)'
            ] : [
              '0 0 15px rgba(255, 0, 0, 0.4), inset 0 0 15px rgba(255, 255, 255, 0.1)',
              '0 0 20px rgba(255, 0, 0, 0.6), inset 0 0 20px rgba(255, 255, 255, 0.2)',
              '0 0 15px rgba(255, 0, 0, 0.4), inset 0 0 15px rgba(255, 255, 255, 0.1)'
            ]
          }}
          transition={{ 
            duration: 1, 
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          {/* Inner REC dot */}
          <motion.div
            className="w-3 h-3 rounded-full bg-white"
            animate={{
              scale: isRecording ? [1, 0.7, 1] : [0.7, 1, 0.7],
              opacity: isRecording ? [1, 0.8, 1] : [0.6, 0.8, 0.6]
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
          
          {/* REC Text */}
          <motion.div
            className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-white text-xs font-bold tracking-wider bg-red-600 px-2 py-1 rounded"
            animate={{
              opacity: isRecording ? [1, 0.7, 1] : [0.5, 0.3, 0.5]
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            REC
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Trail Points */}
      {trail.map((point, index) => {
        const age = (Date.now() - point.id) / 1000
        const opacity = Math.max(0, 1 - age * 1.5)
        const scale = Math.max(0.2, 1 - age)
        
        return (
          <motion.div
            key={point.id}
            className="fixed"
            style={{
              left: point.x - 4,
              top: point.y - 4,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: scale * 0.6,
              opacity: opacity * 0.8,
            }}
            exit={{ scale: 0, opacity: 0 }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{
                background: point.isRecording 
                  ? `radial-gradient(circle, rgba(255, 0, 0, ${opacity}) 0%, rgba(255, 0, 0, ${opacity * 0.3}) 70%, transparent 100%)`
                  : `radial-gradient(circle, rgba(255, 0, 0, ${opacity * 0.5}) 0%, rgba(255, 0, 0, ${opacity * 0.1}) 70%, transparent 100%)`,
                boxShadow: point.isRecording 
                  ? `0 0 8px rgba(255, 0, 0, ${opacity * 0.8})`
                  : `0 0 4px rgba(255, 0, 0, ${opacity * 0.4})`
              }}
            />
          </motion.div>
        )
      })}

      {/* Recording Glow Effect */}
      <motion.div
        className="fixed rounded-full pointer-events-none"
        style={{
          left: mousePosition.x - 40,
          top: mousePosition.y - 40,
          width: 80,
          height: 80,
        }}
        animate={{
          background: isRecording ? [
            'radial-gradient(circle, rgba(255, 0, 0, 0.1) 0%, transparent 60%)',
            'radial-gradient(circle, rgba(255, 0, 0, 0.2) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(255, 0, 0, 0.1) 0%, transparent 60%)'
          ] : [
            'radial-gradient(circle, rgba(255, 0, 0, 0.05) 0%, transparent 50%)',
            'radial-gradient(circle, rgba(255, 0, 0, 0.1) 0%, transparent 60%)',
            'radial-gradient(circle, rgba(255, 0, 0, 0.05) 0%, transparent 50%)'
          ],
          scale: isRecording ? [1, 1.3, 1] : [1, 1.1, 1],
          filter: ['blur(8px)', 'blur(12px)', 'blur(8px)']
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
    </div>
  )
}