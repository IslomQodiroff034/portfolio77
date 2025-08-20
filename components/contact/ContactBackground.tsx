'use client'

import { motion } from 'motion/react'

export function ContactBackground() {
  return (
    <>
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          className="w-full h-full opacity-30"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(62, 96, 248, 0.1) 0%, transparent 50%), linear-gradient(135deg, rgba(30, 74, 97, 0.05) 0%, rgba(62, 96, 248, 0.05) 100%)'
          }}
          animate={{
            background: [
              'radial-gradient(ellipse at center, rgba(62, 96, 248, 0.1) 0%, transparent 50%)',
              'radial-gradient(ellipse at bottom left, rgba(30, 74, 97, 0.1) 0%, transparent 50%)',
              'radial-gradient(ellipse at center, rgba(62, 96, 248, 0.1) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* 3D Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(window.innerWidth < 768 ? 4 : 8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${15 + Math.random() * 70}%`,
              top: `${15 + Math.random() * 70}%`,
            }}
            animate={{
              rotateX: [0, window.innerWidth < 768 ? 180 : 360, 0],
              rotateY: [0, window.innerWidth < 768 ? 90 : 180, window.innerWidth < 768 ? 180 : 360],
              scale: [1, window.innerWidth < 768 ? 1.1 : 1.2, 1],
              opacity: [0.2, window.innerWidth < 768 ? 0.4 : 0.6, 0.2],
            }}
            transition={{
              duration: 8 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 1.5,
              ease: 'easeInOut',
            }}
          >
            <div 
              className="w-4 h-4 md:w-8 md:h-8 rounded-lg"
              style={{
                background: i % 2 === 0 
                  ? 'linear-gradient(135deg, #3E60F8, #1E4A61)' 
                  : 'linear-gradient(135deg, #1E4A61, #FFFFFF)',
                filter: 'blur(1px)',
                boxShadow: '0 4px 16px rgba(62, 96, 248, 0.3)'
              }}
            />
          </motion.div>
        ))}
      </div>
    </>
  )
}