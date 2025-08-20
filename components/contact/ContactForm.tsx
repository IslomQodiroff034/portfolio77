'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { MessageCircle, Send } from 'lucide-react'
import { toast } from 'sonner@2.0.3'
import { PROJECT_TYPES } from './constants'

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    telegram: '',
    phone: '',
    projectType: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const telegramMessage = `
🎬 Yangi Loyiha Buyurtmasi!

👤 Ism: ${formData.name}
📱 Telegram: @${formData.telegram.replace('@', '')}
📞 Telefon: ${formData.phone}
🎥 Loyiha turi: ${formData.projectType}

💬 Xabar:
${formData.message}

⏰ Vaqt: ${new Date().toLocaleString('uz-UZ')}
      `

      const telegramUrl = `https://t.me/islomqodiroff?text=${encodeURIComponent(telegramMessage)}`
      window.open(telegramUrl, '_blank')

      toast.success('Xabar muvaffaqiyatli yuborildi! Telegram orqali bog\'lanamiz.')
      
      setFormData({
        name: '',
        telegram: '',
        phone: '',
        projectType: '',
        message: ''
      })
    } catch (error) {
      toast.error('Xabar yuborishda xatolik yuz berdi. Iltimos qayta urinib ko\'ring.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -100, rotateY: -30 }}
      whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <Card className="glassmorphism-dark border-[#3E60F8]/20">
        <CardHeader>
          <CardTitle className="text-2xl md:text-3xl text-white flex items-center">
            <Send className="w-7 h-7 text-[#3E60F8] mr-3" />
            Formani to'ldiring
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Input
                placeholder="Ismingiz"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="glassmorphism border-[#3E60F8]/30 text-white placeholder:text-white/60"
                required
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Input
                placeholder="Telegram username (@username)"
                value={formData.telegram}
                onChange={(e) => handleChange('telegram', e.target.value)}
                className="glassmorphism border-[#3E60F8]/30 text-white placeholder:text-white/60"
                required
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Input
                type="tel"
                placeholder="Telefon raqamingiz"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="glassmorphism border-[#3E60F8]/30 text-white placeholder:text-white/60"
                required
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Select value={formData.projectType} onValueChange={(value) => handleChange('projectType', value)}>
                <SelectTrigger className="glassmorphism border-[#3E60F8]/30 text-white">
                  <SelectValue placeholder="Loyiha turini tanlang" />
                </SelectTrigger>
                <SelectContent className="glassmorphism-dark border-[#3E60F8]/30">
                  {PROJECT_TYPES.map((type, index) => (
                    <SelectItem key={index} value={type} className="text-white hover:bg-[#3E60F8]/20">
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <Textarea
                placeholder="Loyiha haqida batafsil ma'lumot..."
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                rows={4}
                className="glassmorphism border-[#3E60F8]/30 text-white placeholder:text-white/60"
                required
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              viewport={{ once: true }}
            >
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full border-0 text-white py-4 text-lg"
                style={{
                  background: 'linear-gradient(135deg, #1E4A61 0%, #3E60F8 100%)',
                  boxShadow: '0 8px 25px rgba(62, 96, 248, 0.4)'
                }}
              >
                {isSubmitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="w-6 h-6 border-2 border-white border-t-transparent rounded-full mr-3"
                  />
                ) : (
                  <MessageCircle className="w-6 h-6 mr-3" />
                )}
                {isSubmitting ? 'Yuborilmoqda...' : 'Telegram orqali yuborish'}
              </Button>
            </motion.div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
}