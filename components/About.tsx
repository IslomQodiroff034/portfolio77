'use client'

import { motion } from 'motion/react'
import { Card, CardContent } from './ui/card'
import exampleImage from 'figma:asset/4fe4eb53a4762d0abe279f1a72a6e9128f71535a.png'
import { 
  Award, 
  Users, 
  Calendar, 
  Target,
  Camera,
  Video,
  Edit,
  Sparkles,
  Star,
  Trophy,
  Clock,
  Heart,
  Code,
  TrendingUp,
  Globe,
  Monitor
} from 'lucide-react'

export default function About() {
  const achievements = [
    {
      icon: Clock,
      title: "6 oy+ tajriba",
      description: "Video montaj sohasida",
      color: "#3E60F8",
      count: "6+"
    },
    {
      icon: Users,
      title: "80% mijozlar",
      description: "Mamnun mijozlar bilan ishlash",
      color: "#1E4A61", 
      count: "80%"
    },
    {
      icon: Video,
      title: "15+ loyiha",
      description: "Yakunlangan video loyihalar",
      color: "#FFFFFF",
      count: "15+"
    },
    {
      icon: Star,
      title: "4.6 reyting",
      description: "Mijozlar baholashi",
      color: "#3E60F8",
      count: "4.6"
    }
  ]

  const skills = [
    { name: "Adobe Premiere Pro", level: 75, color: "#3E60F8" },
    { name: "After Effects", level: 65, color: "#1E4A61" },
    { name: "Camera Work", level: 60, color: "#FFFFFF" },
    { name: "Motion Graphics", level: 50, color: "#3E60F8" },
    { name: "Color Grading", level: 60, color: "#1E4A61" }
  ]

  const specialties = [
    {
      emoji: "📸",
      title: "Hayot + Ish + Rivojlanish",
      description: "Har bir lahzani qaytarib berish"
    },
    {
      emoji: "💻", 
      title: "IT(Media & Dasturlash) sohasida 2+ yillik tajriba",
      description: "Texnologiya va kreativlikni birlashtirish"
    },
    {
      emoji: "🌐",
      title: "Web saytlar yasash va dasturlash",
      description: "Zamonaviy web texnologiyalar bilan ishlash"
    },
    {
      emoji: "🚀",
      title: "Kontent orqali brendingizni rivojlantiramiz",
      description: "Sizning brendingiz uchun kuchli video"
    },
    {
      emoji: "🎬",
      title: "Ijtimoiy tarmoqlar uchun kreativ videolar",
      description: "Zamonaviy platformalar uchun moslashtirilgan"
    }
  ]

  return (
    <section id="about" className="py-16 md:py-24 relative overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0">
        <motion.div
          className="w-full h-full"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(62, 96, 248, 0.1) 0%, transparent 70%), linear-gradient(135deg, rgba(30, 74, 97, 0.05) 0%, rgba(62, 96, 248, 0.05) 100%)'
          }}
          animate={{
            background: [
              'radial-gradient(ellipse at center, rgba(62, 96, 248, 0.1) 0%, transparent 70%), linear-gradient(135deg, rgba(30, 74, 97, 0.05) 0%, rgba(62, 96, 248, 0.05) 100%)',
              'radial-gradient(ellipse at top left, rgba(30, 74, 97, 0.1) 0%, transparent 70%), linear-gradient(225deg, rgba(62, 96, 248, 0.05) 0%, rgba(30, 74, 97, 0.05) 100%)',
              'radial-gradient(ellipse at center, rgba(62, 96, 248, 0.1) 0%, transparent 70%), linear-gradient(135deg, rgba(30, 74, 97, 0.05) 0%, rgba(62, 96, 248, 0.05) 100%)'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Floating 3D Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(window.innerWidth < 768 ? 5 : 10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              rotateX: [0, 360, 0],
              rotateY: [0, 180, 360],
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: i * 1.2,
              ease: 'easeInOut',
            }}
          >
            <Sparkles 
              className="w-4 h-4 md:w-6 md:h-6"
              style={{ 
                color: i % 3 === 0 ? '#3E60F8' : i % 3 === 1 ? '#1E4A61' : '#FFFFFF',
                filter: 'blur(1px)'
              }}
            />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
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
              Men haqimda
            </span>
          </motion.h2>
          <motion.p 
            className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Qodirov Islom - Kreativ videomontajchi va web dasturchi
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          {/* Left Column - Image and Intro */}
          <motion.div
            initial={{ opacity: 0, x: -100, rotateY: -30 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Creative Image */}
            <motion.div
              whileHover={{ 
                scale: window.innerWidth >= 768 ? 1.05 : 1.02,
                rotateY: window.innerWidth >= 768 ? 10 : 0,
                rotateX: window.innerWidth >= 768 ? 5 : 0
              }}
              className="relative md:preserve-3d"
            >
              <div className="relative overflow-hidden rounded-3xl">
                <motion.img
                  src={exampleImage}
                  alt="Qodirov Islom - Kreativ Videomontajchi"
                  className="w-full h-96 md:h-[500px] object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E4A61]/80 via-transparent to-[#3E60F8]/30" />
                
                {/* Floating Badge */}
                <motion.div
                  className="absolute bottom-6 left-6 glassmorphism-dark p-4 rounded-2xl"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: 5,
                    boxShadow: '0 15px 35px rgba(62, 96, 248, 0.4)'
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <Monitor className="w-6 h-6 text-[#3E60F8]" />
                    <span className="text-white font-medium">Web & Video</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Introduction Text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="glassmorphism-dark p-6 md:p-8 rounded-2xl"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                <motion.span
                  whileHover={{ 
                    color: '#3E60F8',
                    textShadow: '0 5px 15px rgba(62, 96, 248, 0.5)'
                  }}
                >
                  Qodirov Islom
                </motion.span>
              </h3>
              <p className="text-white/80 leading-relaxed text-lg mb-6">
                Assalomu Alaykum men Qodirov Islom. Media va IT sohasida 2+ yillik tajriba. 
                Eng tez web sayt yasashim haqida ham malakam bor. Video montaj sohasida ham 
                yaxshi ko'nikmalar to'pladim va camera bilan ishlashim odamlarning e'tiborini tortadi. 
                Har bir loyihaga ijodiy yondashuv va professional sifat bilan qarashim mening asosiy tamoyilim.
              </p>
              
              <div className="flex items-center space-x-4">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Heart className="w-6 h-6 text-red-400" />
                </motion.div>
                <span className="text-white/70">Video va web yaratish - mening ishtiyoqim!</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Skills and Stats */}
          <motion.div
            initial={{ opacity: 0, x: 100, rotateY: 30 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Skills */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="glassmorphism-dark p-6 md:p-8 rounded-2xl"
            >
              <h4 className="text-2xl font-bold text-white mb-8 flex items-center">
                <Target className="w-7 h-7 text-[#3E60F8] mr-3" />
                Texnik ko'nikmalar
              </h4>
              
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-white font-medium">{skill.name}</span>
                      <span className="text-white/70">{skill.level}%</span>
                    </div>
                    <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}80)` }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
                  whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ 
                    scale: window.innerWidth >= 768 ? 1.05 : 1.02,
                    rotateY: window.innerWidth >= 768 ? 10 : 0,
                    boxShadow: `0 15px 35px ${achievement.color}30`
                  }}
                  viewport={{ once: true }}
                  className="glassmorphism p-6 rounded-2xl text-center border border-[#3E60F8]/20 hover:border-[#3E60F8]/50 transition-all duration-300"
                >
                  <motion.div
                    whileHover={{ 
                      rotateY: 360,
                      scale: 1.3
                    }}
                    transition={{ duration: 0.8 }}
                  >
                    <achievement.icon 
                      className="w-8 h-8 mx-auto mb-3" 
                      style={{ color: achievement.color }}
                    />
                  </motion.div>
                  <motion.div 
                    className="text-2xl font-bold text-white mb-2"
                    whileHover={{ 
                      scale: 1.1,
                      color: achievement.color
                    }}
                  >
                    {achievement.count}
                  </motion.div>
                  <p className="text-white/70 text-sm">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Specialties Section */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.h3 
            className="text-3xl md:text-4xl font-bold text-center text-white mb-12"
            whileHover={{ 
              scale: 1.05,
              textShadow: '0 10px 30px rgba(62, 96, 248, 0.5)'
            }}
          >
            Mening ixtisosligim
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {specialties.map((specialty, index) => (
              <motion.div
                key={specialty.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.02,
                  rotateY: window.innerWidth >= 768 ? 5 : 0
                }}
                viewport={{ once: true }}
                className="glassmorphism-dark p-6 md:p-8 rounded-2xl h-full"
              >
                <div className="flex items-start space-x-4 h-full">
                  <motion.div
                    className="text-3xl md:text-4xl flex-shrink-0"
                    whileHover={{ 
                      scale: 1.3,
                      rotateZ: 15
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {specialty.emoji}
                  </motion.div>
                  <div className="flex-1">
                    <h4 className="text-lg md:text-xl font-bold text-white mb-2">
                      {specialty.title}
                    </h4>
                    <p className="text-white/70 leading-relaxed">
                      {specialty.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}