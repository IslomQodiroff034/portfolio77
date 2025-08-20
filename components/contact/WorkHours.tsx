'use client'

import { motion } from 'motion/react'
import { Card, CardContent } from '../ui/card'
import { Clock, CheckCircle } from 'lucide-react'

export function WorkHours() {
  return (
    <Card className="glassmorphism-dark border-[#3E60F8]/20">
      <CardContent className="p-8">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
          <Clock className="w-6 h-6 text-[#3E60F8] mr-3" />
          Ish vaqti
        </h3>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-white/80">Dushanba - Shanba</span>
            <span className="text-white font-medium">9:00 - 19:00</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/80">Yakshanba</span>
            <span className="text-white font-medium">Dam olish kuni</span>
          </div>
          <div className="mt-6 p-4 glassmorphism rounded-xl">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-white/90">Professional xizmat kafolatlanadi</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}