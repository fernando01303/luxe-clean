"use client"
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { MessageCircle } from 'lucide-react'

export function QuickQuoteForm() {
  const [formData, setFormData] = useState({
    item: '',
    address: '',
    phone: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Formatting WhatsApp Message
    const text = `Olá! Gostaria de um orçamento rápido para higienização.\n\n*Item:* ${formData.item}\n*Endereço:* ${formData.address}\n*Contato:* ${formData.phone}`
    const encodedText = encodeURIComponent(text)
    // Número provisório. Trocar pelo real depois
    const waUrl = `https://wa.me/5542998302738?text=${encodedText}`
    window.open(waUrl, '_blank')
  }

  return (
    <motion.form 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
      onSubmit={handleSubmit}
      className="glass p-8 rounded-3xl w-full max-w-md mx-auto lg:mx-0 flex flex-col gap-5 text-left shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-white/50 relative overflow-hidden group"
    >
      {/* Shine effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      
      <div className="space-y-1.5 relative z-10">
        <h3 className="font-semibold tracking-tight text-2xl text-primary">Orçamento Rápido</h3>
        <p className="text-sm text-foreground/70">Preencha para receber o valor no WhatsApp</p>
      </div>
      
      <div className="space-y-4 mt-2 relative z-10">
        <div>
          <label className="text-xs font-medium text-foreground/80 ml-1 uppercase tracking-wider">O que deseja limpar?</label>
          <select 
            required 
            name="item" 
            value={formData.item} 
            onChange={handleChange}
            className="w-full mt-1.5 p-3.5 rounded-xl border border-black/5 bg-white/70 focus:bg-white text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none shadow-sm"
          >
             <option value="">Selecione o serviço...</option>
             <option value="Tapete">Tapete</option>
             <option value="Sofá">Sofá</option>
             <option value="Colchão">Colchão</option>
             <option value="Impermeabilização">Impermeabilização</option>
             <option value="Outros">Outros</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-foreground/80 ml-1 uppercase tracking-wider">Bairro / Endereço</label>
          <input 
            required 
            type="text" 
            name="address"
            placeholder="Ex: Cerqueira César, SP" 
            value={formData.address} 
            onChange={handleChange}
            className="w-full mt-1.5 p-3.5 rounded-xl border border-black/5 bg-white/70 focus:bg-white text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none shadow-sm placeholder:text-black/30"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-foreground/80 ml-1 uppercase tracking-wider">Seu Telefone</label>
          <input 
            required 
            type="tel" 
            name="phone"
            placeholder="(11) 99999-9999" 
            value={formData.phone} 
            onChange={handleChange}
            className="w-full mt-1.5 p-3.5 rounded-xl border border-black/5 bg-white/70 focus:bg-white text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none shadow-sm placeholder:text-black/30"
          />
        </div>
      </div>
      
      <Button variant="success" size="lg" className="w-full mt-4 h-14 font-semibold text-base group relative z-10 shadow-lg hover:shadow-success/40 transition-all decoration-none" type="submit">
        <MessageCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
        Receber Orçamento no WhatsApp
      </Button>
    </motion.form>
  )
}
