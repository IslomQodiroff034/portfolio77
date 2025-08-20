'use client'

import { motion } from 'motion/react'
import { useState } from 'react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { Card, CardContent } from './ui/card'
import { Badge } from './ui/badge'
import { Play, Eye, Heart, ArrowUpRight, X } from 'lucide-react'

export default function Portfolio() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)

  const projects = [
    {
      id: 1,
      title: "01",
      image: "https://images.unsplash.com/photo-1496598894108-068941485c21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjYW1lcmElMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzU1NTgyOTk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      views: "12.5K",
      likes: "890",
      color: "#3E60F8",
      description: "Kreativ video loyiha"
    },
    {
      id: 2,
      title: "02",
      image: "https://images.unsplash.com/photo-1744705468018-04929c448231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwcHJvZHVjdGlvbiUyMHN0dWRpbyUyMGxpZ2h0c3xlbnwxfHx8fDE3NTU2NjMyMzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      views: "8.2K",
      likes: "564",
      color: "#1E4A61",
      description: "Ajoyib video kontenti"
    },
    {
      id: 3,
      title: "03",
      image: "https://images.unsplash.com/photo-1727142073871-d40f5a7c76d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjB3b3Jrc3BhY2UlMjBjaW5lbWF0aWN8ZW58MXx8fHwxNzU1NjYzMjI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      views: "15.7K",
      likes: "1.2K",
      color: "#FFFFFF",
      description: "Professional video ishlov"
    },
    {
      id: 4,
      title: "04",
      image: "https://images.unsplash.com/photo-1496598894108-068941485c21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjYW1lcmElMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzU1NTgyOTk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      views: "9.8K",
      likes: "743",
      color: "#3E60F8",
      description: "Kreativ loyiha natijasi"
    },
    {
      id: 5,
      title: "05",
      image: "https://images.unsplash.com/photo-1744705468018-04929c448231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwcHJvZHVjdGlvbiUyMHN0dWRpbyUyMGxpZ2h0c3xlbnwxfHx8fDE3NTU2NjMyMzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      views: "25.1K",
      likes: "2.1K",
      color: "#1E4A61",
      description: "Ajoyib video montaj"
    },
    {
      id: 6,
      title: "06",
      image: "https://images.unsplash.com/photo-1727142073871-d40f5a7c76d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjB3b3Jrc3BhY2UlMjBjaW5lbWF0aWM?=fixedKey&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      views: "7.4K",
      likes: "612",
      color: "#FFFFFF",
      description: "Sifatli video loyiha"
    }
  ]

  return (
    <section id="portfolio" className="py-16 md:py-24 relative overflow-hidden">
      {/* Video Modal */}
      {selectedVideo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: 'rgba(0, 0, 0, 0.9)' }}
          onClick={() => setSelectedVideo(null)}
        >
          <motion.div
            initial={{ scale: 0.5, rotateY: -90 }}
            animate={{ scale: 1, rotateY: 0 }}
            exit={{ scale: 0.5, rotateY: 90 }}
            transition={{ duration: 0.5 }}
            className="relative max-w-sm md:max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Reels-style container */}
            <div className="relative w-full rounded-3xl overflow-hidden" style={{ aspectRatio: '9/16' }}>
              <video
                autoPlay
                controls
                className="w-full h-full object-cover"
              >
                <source src={selectedVideo} type="video/mp4" />
              </video>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-4 -right-4 w-12 h-12 rounded-full glassmorphism-dark flex items-center justify-center text-white"
            >
              <X className="w-6 h-6" />
            </motion.button>
          </motion.div>
        </motion.div>
      )}

      {/* Animated Background */}
      <div className="absolute inset-0">
        <div
          className="w-full h-full opacity-20 md:opacity-30"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(62, 96, 248, 0.1) 0%, transparent 50%), linear-gradient(135deg, rgba(30, 74, 97, 0.05) 0%, rgba(62, 96, 248, 0.05) 100%)'
          }}
        />
      </div>

      {/* 3D Floating Elements - Reduced for mobile */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(window.innerWidth < 768 ? 4 : 8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              rotateX: [0, window.innerWidth < 768 ? 180 : 360, 0],
              rotateY: [0, window.innerWidth < 768 ? 90 : 180, window.innerWidth < 768 ? 180 : 360],
              scale: [1, window.innerWidth < 768 ? 1.2 : 1.3, 1],
              opacity: [0.2, window.innerWidth < 768 ? 0.4 : 0.6, 0.2],
            }}
            transition={{
              duration: 6 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 1,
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
              }}
            />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: -20 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8"
            whileHover={{ 
              scale: window.innerWidth >= 768 ? 1.05 : 1.02, 
              rotateY: window.innerWidth >= 768 ? 5 : 0 
            }}
          >
            <span className="text-gradient">
              Loyihalarim
            </span>
          </motion.h2>
          <motion.p 
            className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Eng yaxshi video loyihalarimiz bilan tanishing. Har bir video professional sifat va kreativ yondashuv bilan yaratilgan.
          </motion.p>
        </motion.div>

        {/* Reels Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ 
                opacity: 0, 
                y: 60, 
                rotateY: window.innerWidth >= 768 ? -20 : 0,
                scale: 0.9 
              }}
              whileInView={{ 
                opacity: 1, 
                y: 0, 
                rotateY: 0,
                scale: 1 
              }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: 'easeOut'
              }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: window.innerWidth >= 768 ? 1.05 : 1.02,
                rotateY: window.innerWidth >= 768 ? 5 : 0,
                z: 50
              }}
              className="group cursor-pointer"
              onHoverStart={() => setHoveredProject(project.id)}
              onHoverEnd={() => setHoveredProject(null)}
            >
              <Card className="glassmorphism-dark border-[#3E60F8]/20 hover:border-[#3E60F8]/50 transition-all duration-300 overflow-hidden h-full">
                <div 
                  className="relative overflow-hidden"
                  style={{ aspectRatio: '9/16' }}
                  onClick={() => setSelectedVideo(project.videoUrl)}
                >
                  {/* Video Preview on Hover */}
                  {hoveredProject === project.id ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 1.2 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.4 }}
                      className="relative w-full h-full"
                    >
                      <video
                        autoPlay
                        muted
                        loop
                        className="w-full h-full object-cover"
                        style={{ filter: 'brightness(0.8)' }}
                      >
                        <source src={project.videoUrl} type="video/mp4" />
                      </video>
                      
                      {/* Video Overlay */}
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        style={{
                          background: 'linear-gradient(135deg, rgba(30, 74, 97, 0.6) 0%, rgba(62, 96, 248, 0.4) 100%)',
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <motion.div
                          className="glassmorphism-dark px-4 py-2 rounded-xl flex items-center space-x-2"
                          whileHover={{ scale: 1.1 }}
                        >
                          <Play className="w-4 h-4 text-[#3E60F8]" />
                          <span className="text-white text-sm font-medium">Ko'rish</span>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.div
                      whileHover={{ 
                        scale: window.innerWidth >= 768 ? 1.1 : 1.05
                      }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                    >
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  )}
                  
                  {/* Play Button */}
                  <motion.div 
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                    style={{
                      background: hoveredProject === project.id ? 'transparent' : 'linear-gradient(135deg, rgba(30, 74, 97, 0.8) 0%, rgba(62, 96, 248, 0.6) 100%)',
                      backdropFilter: hoveredProject === project.id ? 'none' : 'blur(8px)'
                    }}
                  >
                    {hoveredProject !== project.id && (
                      <motion.button
                        whileHover={{ 
                          scale: window.innerWidth >= 768 ? 1.3 : 1.2, 
                          rotateY: window.innerWidth >= 768 ? 180 : 90,
                          boxShadow: '0 15px 30px rgba(62, 96, 248, 0.5)'
                        }}
                        whileTap={{ scale: 0.9 }}
                        className="relative overflow-hidden rounded-full p-3"
                        style={{
                          background: 'linear-gradient(135deg, #3E60F8 0%, #1E4A61 100%)',
                          boxShadow: '0 8px 25px rgba(62, 96, 248, 0.4)'
                        }}
                      >
                        <motion.div
                          className="absolute inset-0 bg-white/20"
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        />
                        <Play className="w-5 h-5 md:w-6 md:h-6 text-white relative z-10" />
                      </motion.button>
                    )}
                  </motion.div>

                  {/* Project Number */}
                  <motion.div
                    className="absolute top-3 left-3 glassmorphism-dark px-3 py-1 rounded-full"
                    initial={{ scale: 0, rotate: -90 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ 
                      scale: window.innerWidth >= 768 ? 1.2 : 1.1,
                      boxShadow: `0 5px 15px ${project.color}50`
                    }}
                  >
                    <motion.span 
                      className="text-xl md:text-2xl font-bold"
                      style={{ color: project.color }}
                      whileHover={{ 
                        scale: 1.1,
                        textShadow: `0 3px 10px ${project.color}80`
                      }}
                    >
                      {project.title}
                    </motion.span>
                  </motion.div>
                </div>

                <CardContent className="p-3 md:p-4">
                  <div className="flex justify-between items-center">
                    <motion.div 
                      className="flex items-center space-x-1 text-white/70"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Eye className="w-3 h-3 md:w-4 md:h-4" />
                      <span className="text-xs md:text-sm">{project.views}</span>
                    </motion.div>
                    
                    <motion.div 
                      className="flex items-center space-x-1 text-white/70"
                      whileHover={{ scale: 1.05 }}
                    >
                      <motion.div
                        whileHover={{ 
                          scale: 1.2,
                          color: '#ff6b6b'
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <Heart className="w-3 h-3 md:w-4 md:h-4" />
                      </motion.div>
                      <span className="text-xs md:text-sm">{project.likes}</span>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12 md:mt-16"
        >
          <motion.button
            whileHover={{ 
              scale: window.innerWidth >= 768 ? 1.1 : 1.05,
              rotateY: window.innerWidth >= 768 ? 10 : 0,
              rotateX: window.innerWidth >= 768 ? 5 : 0,
              boxShadow: '0 15px 35px rgba(62, 96, 248, 0.4)'
            }}
            whileTap={{ scale: 0.95 }}
            className="relative overflow-hidden px-8 md:px-12 py-4 md:py-6 rounded-xl md:rounded-2xl text-lg md:text-xl text-white border-0"
            style={{
              background: 'linear-gradient(135deg, #1E4A61 0%, #3E60F8 50%, #3E60F8 100%)',
              boxShadow: '0 8px 25px rgba(62, 96, 248, 0.3)'
            }}
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20"
              animate={{ x: ['-200%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
            <span className="relative z-10">Sizning loyihangiz uchun murojaat qiling</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}