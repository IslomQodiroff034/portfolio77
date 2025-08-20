'use client'

import { motion } from 'motion/react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { 
  Video, 
  Palette, 
  Zap, 
  Star, 
  Check, 
  Camera,
  MessageCircle
} from 'lucide-react'

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Video Montaj - Oddiy",
      price: "$10",
      duration: "1 martali",
      description: "Oddiy video montaj xizmatlari",
      icon: Video,
      color: "#1E4A61",
      features: [
        "Asosiy kesish va birlashtirish",
        "Oddiy o'tishlar",
        "Asosiy rang tuzatish",
        "HD sifat",
        "Tez tayyorlash"
      ],
      popular: false
    },
    {
      id: 2,
      title: "Video Montaj - O'rtacha", 
      price: "$15",
      duration: "1 martali",
      description: "O'rtacha darajadagi montaj uchun",
      icon: Camera,
      color: "#3E60F8",
      features: [
        "Professional kesish",
        "Kreativ o'tishlar",
        "Rang gradatsiya",
        "Audio balanslashtirish", 
        "Full HD sifat",
        "Musiqiy effektlar"
      ],
      popular: true
    },
    {
      id: 3,
      title: "Video Montaj - Premium",
      price: "$20", 
      duration: "1 martali",
      description: "Murakkabroq va kreativroq montaj",
      icon: Star,
      color: "#FFFFFF",
      features: [
        "Professional montaj",
        "Motion graphics",
        "Maxsus effektlar",
        "Professional audio",
        "4K sifat",
        "Brending elementlari",
        "Unlimited qayta ishlash"
      ],
      popular: false
    }
  ]

  const openTelegram = () => {
    window.open('https://t.me/islomqodiroff', '_blank')
  }

  const openTelegramChannel = () => {
    window.open('https://t.me/islom_qodiroff', '_blank')
  }

  return (
    <section id="services" className="py-16 md:py-24 relative overflow-hidden">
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
              'radial-gradient(ellipse at top right, rgba(30, 74, 97, 0.1) 0%, transparent 50%)',
              'radial-gradient(ellipse at center, rgba(62, 96, 248, 0.1) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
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
              opacity: [0.3, window.innerWidth < 768 ? 0.5 : 0.7, 0.3],
            }}
            transition={{
              duration: 8 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 1.5,
              ease: 'easeInOut',
            }}
          >
            <div 
              className="w-6 h-6 md:w-12 md:h-12 rounded-xl"
              style={{
                background: i % 2 === 0 
                  ? 'linear-gradient(135deg, #3E60F8, #1E4A61)' 
                  : 'linear-gradient(135deg, #1E4A61, #FFFFFF)',
                filter: 'blur(2px)',
                boxShadow: '0 8px 32px rgba(62, 96, 248, 0.3)'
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
          className="text-center mb-16 md:mb-24"
        >
          <motion.div
            className="inline-flex items-center space-x-2 glassmorphism-dark px-4 py-2 rounded-full mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Star className="w-5 h-5 text-[#3E60F8]" />
            <span className="text-white/80">6 oy+ tajriba</span>
          </motion.div>

          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8"
            whileHover={{ 
              scale: window.innerWidth >= 768 ? 1.05 : 1.02,
              rotateY: window.innerWidth >= 768 ? 5 : 0
            }}
          >
            <span className="text-gradient">
              Bizning xizmatlar
            </span>
          </motion.h2>
          <motion.p 
            className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Professional video editing xizmatlarimiz bilan tanishing. Har bir narx 1 martalik uchun!
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ 
                opacity: 0, 
                y: 60,
                rotateY: window.innerWidth >= 768 ? -30 : 0,
                scale: 0.9
              }}
              whileInView={{ 
                opacity: 1, 
                y: 0,
                rotateY: 0,
                scale: 1
              }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.15,
                ease: 'easeOut'
              }}
              whileHover={{ 
                scale: window.innerWidth >= 768 ? 1.05 : 1.02,
                rotateY: window.innerWidth >= 768 ? 10 : 0,
                rotateX: window.innerWidth >= 768 ? 5 : 0,
                z: 50
              }}
              viewport={{ once: true }}
              className="relative md:preserve-3d group"
            >
              {service.popular && (
                <motion.div
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                >
                  <Badge 
                    className="border-0 text-white px-4 py-2"
                    style={{
                      background: 'linear-gradient(135deg, #3E60F8 0%, #1E4A61 100%)',
                      boxShadow: '0 4px 15px rgba(62, 96, 248, 0.4)'
                    }}
                  >
                    ⭐ Mashhur
                  </Badge>
                </motion.div>
              )}
              
              <Card 
                className="glassmorphism-dark border-[#3E60F8]/20 hover:border-[#3E60F8]/50 transition-all duration-300 h-full relative overflow-hidden"
                style={{
                  background: service.popular 
                    ? 'linear-gradient(135deg, rgba(62, 96, 248, 0.15) 0%, rgba(30, 74, 97, 0.15) 100%)'
                    : 'rgba(30, 74, 97, 0.15)'
                }}
              >
                <CardHeader className="pb-4">
                  <motion.div 
                    className="flex items-center justify-between mb-4"
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.div
                      whileHover={{ 
                        rotateY: window.innerWidth >= 768 ? 360 : 180,
                        scale: window.innerWidth >= 768 ? 1.3 : 1.2
                      }}
                      transition={{ duration: 0.6 }}
                      className="w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${service.color}20 0%, ${service.color}10 100%)`,
                        border: `2px solid ${service.color}30`
                      }}
                    >
                      <service.icon 
                        className="w-6 h-6 md:w-8 md:h-8"
                        style={{ color: service.color }}
                      />
                    </motion.div>
                    <div className="text-right">
                      <motion.div 
                        className="text-2xl md:text-3xl font-bold text-white"
                        whileHover={{ 
                          scale: 1.1,
                          color: service.color
                        }}
                      >
                        {service.price}
                      </motion.div>
                      <div className="text-white/60 text-sm">{service.duration}</div>
                    </div>
                  </motion.div>
                  
                  <CardTitle className="text-xl md:text-2xl text-white group-hover:text-[#3E60F8] transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                  <p className="text-white/70 leading-relaxed">
                    {service.description}
                  </p>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: featureIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-3"
                      >
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                        </motion.div>
                        <span className="text-white/80">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                  
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      className="w-full border-0 text-white py-3"
                      style={{
                        background: `linear-gradient(135deg, ${service.color === '#FFFFFF' ? '#3E60F8' : service.color} 0%, #1E4A61 100%)`,
                        boxShadow: `0 6px 20px ${service.color === '#FFFFFF' ? '#3E60F8' : service.color}40`
                      }}
                      onClick={openTelegram}
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Buyurtma berish
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.div
            className="glassmorphism-dark p-8 md:p-12 rounded-3xl max-w-4xl mx-auto"
            whileHover={{ scale: 1.02 }}
          >
            <motion.h3 
              className="text-2xl md:text-4xl font-bold text-white mb-6"
              whileHover={{ 
                scale: 1.05,
                textShadow: '0 10px 30px rgba(62, 96, 248, 0.5)'
              }}
            >
              Telegram kanalimizga obuna bo'ling! 🚀
            </motion.h3>
            <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed">
              Eng yangi video loyihalar, montaj sirlari va professional maslahatlar
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.div
                whileHover={{ 
                  scale: 1.05,
                  rotateY: window.innerWidth >= 768 ? 10 : 0
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="border-0 text-white px-8 py-4 text-lg"
                  style={{
                    background: 'linear-gradient(135deg, #0088cc 0%, #005577 100%)',
                    boxShadow: '0 8px 25px rgba(0, 136, 204, 0.4)'
                  }}
                  onClick={openTelegramChannel}
                >
                  <MessageCircle className="w-6 h-6 mr-3" />
                  Kanalga obuna bo'ling
                </Button>
              </motion.div>
              
              <motion.div
                whileHover={{ 
                  scale: 1.05,
                  rotateY: window.innerWidth >= 768 ? -10 : 0
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-[#3E60F8] text-white hover:bg-[#3E60F8]/20 px-8 py-4 text-lg backdrop-blur-xl"
                  style={{
                    background: 'rgba(62, 96, 248, 0.1)',
                    boxShadow: '0 5px 15px rgba(62, 96, 248, 0.2)'
                  }}
                  onClick={openTelegram}
                >
                  Loyiha uchun murojaat
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}