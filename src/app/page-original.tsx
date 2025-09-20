'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, Clock, Heart, Shield, Users, Mail, Phone, Calendar, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useToast } from '@/hooks/use-toast'

export default function ComingSoon() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  // Set launch date to 10 days from now
  const launchDate = new Date()
  launchDate.setDate(launchDate.getDate() + 10)
  launchDate.setHours(12, 0, 0, 0) // Set to 12:00 PM

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = launchDate.getTime() - now

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email || !email.includes('@')) {
      toast({
        title: 'Invalid Email',
        description: 'Please enter a valid email address',
        variant: 'destructive'
      })
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          source: 'coming-soon'
        }),
      })

      const data = await response.json()

      if (response.ok) {
        toast({
          title: 'Success! 🎉',
          description: data.message,
          variant: 'success'
        })
        setEmail('')
      } else {
        toast({
          title: 'Error',
          description: data.error || 'Something went wrong. Please try again.',
          variant: 'destructive'
        })
      }
    } catch (error) {
      console.error('Signup error:', error)
      toast({
        title: 'Error',
        description: 'Network error. Please check your connection and try again.',
        variant: 'destructive'
      })
    } finally {
      setIsSubmitting(false)
    }
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="relative z-10 p-6">
        <Link href="/">
          <Button
            variant="outline"
            className="border-2 border-senior-blue text-senior-blue hover:bg-senior-blue hover:text-white transition-all duration-300 group"
          >
            <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Button>
        </Link>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex items-center justify-center min-h-[calc(100vh-120px)] px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute top-20 left-20 w-64 h-64 bg-senior-blue/10 rounded-full blur-3xl"
              animate={{
                y: [0, -15, 0],
                x: [0, 8, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute top-40 right-20 w-80 h-80 bg-senior-purple/10 rounded-full blur-3xl"
              animate={{
                y: [0, 15, 0],
                x: [0, -8, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute bottom-20 left-1/3 w-72 h-72 bg-senior-teal/10 rounded-full blur-3xl"
              animate={{
                y: [0, -10, 0],
                x: [0, 12, 0],
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 space-y-8"
          >
            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-senior-blue to-senior-purple shadow-2xl mb-8"
            >
              <Clock className="w-12 h-12 text-white" />
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight"
            >
              Coming Soon
              <span className="block text-gradient bg-gradient-to-r from-senior-blue via-senior-purple to-senior-teal bg-clip-text text-transparent">
                to Your Golden Years
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-lg sm:text-xl md:text-2xl text-slate-700 max-w-3xl mx-auto leading-relaxed"
            >
              We're working hard to bring you the most advanced AI solutions 
              designed specifically for seniors. Get ready for a revolutionary 
              experience that will transform your golden years.
            </motion.p>

            {/* ULTRA PREMIUM COUNTDOWN TIMER */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.5, type: "spring", stiffness: 100 }}
              className="mt-16 relative"
            >
              {/* Glowing Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-senior-blue/20 via-senior-purple/20 to-senior-teal/20 rounded-3xl blur-3xl scale-110"></div>
              
              {/* Main Countdown Container */}
              <div className="relative bg-gradient-to-br from-white/95 via-white/90 to-white/85 backdrop-blur-xl rounded-3xl border-2 border-white/30 shadow-2xl overflow-hidden">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-0 left-0 w-full h-full"
                  >
                    <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
                      <defs>
                        <pattern id="countdown-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                          <circle cx="10" cy="10" r="1" fill="url(#countdown-gradient)" />
                        </pattern>
                        <linearGradient id="countdown-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3B82F6" />
                          <stop offset="50%" stopColor="#8B5CF6" />
                          <stop offset="100%" stopColor="#06B6D4" />
                        </linearGradient>
                      </defs>
                      <rect width="100" height="100" fill="url(#countdown-pattern)" />
                    </svg>
                  </motion.div>
                </div>

                <div className="relative z-10 p-12">
                  {/* Header Section */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.7 }}
                    className="text-center mb-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.8, delay: 0.8, type: "spring", stiffness: 200 }}
                      className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-senior-blue to-senior-purple shadow-2xl mb-6"
                    >
                      <Clock className="w-10 h-10 text-white" />
                    </motion.div>
                    
                    <motion.h3
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.9 }}
                      className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-senior-blue via-senior-purple to-senior-teal mb-4"
                    >
                      LAUNCH COUNTDOWN
                    </motion.h3>
                    
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 1.0 }}
                      className="text-xl text-slate-600 font-medium"
                    >
                      The future of senior living technology launches in:
                    </motion.p>
                  </motion.div>

                  {/* Countdown Numbers */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {[
                      { label: 'DAYS', value: timeLeft.days, color: 'from-red-500 to-pink-500' },
                      { label: 'HOURS', value: timeLeft.hours, color: 'from-orange-500 to-yellow-500' },
                      { label: 'MINUTES', value: timeLeft.minutes, color: 'from-green-500 to-emerald-500' },
                      { label: 'SECONDS', value: timeLeft.seconds, color: 'from-blue-500 to-cyan-500' }
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.5, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ 
                          duration: 0.8, 
                          delay: 1.1 + index * 0.15,
                          type: "spring",
                          stiffness: 150
                        }}
                        whileHover={{ 
                          scale: 1.08,
                          y: -10,
                          transition: { duration: 0.3, type: "spring", stiffness: 300 }
                        }}
                        className="relative group"
                      >
                        {/* Glow Effect */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-2xl blur-lg opacity-30 group-hover:opacity-60 transition-opacity duration-500`}></div>
                        
                        {/* Main Card */}
                        <div className="relative bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 border-2 border-white/50 shadow-xl group-hover:shadow-2xl transition-all duration-500 overflow-hidden">
                          {/* Animated Background */}
                          <motion.div
                            animate={{ 
                              background: [
                                'linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))',
                                'linear-gradient(45deg, rgba(139, 92, 246, 0.1), rgba(6, 182, 212, 0.1))',
                                'linear-gradient(45deg, rgba(6, 182, 212, 0.1), rgba(59, 130, 246, 0.1))'
                              ]
                            }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0"
                          />
                          
                          <div className="relative z-10 text-center">
                            <motion.div 
                              key={item.value}
                              initial={{ scale: 1.3, opacity: 0, rotateY: 90 }}
                              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                              transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
                              className={`text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br ${item.color} mb-4 drop-shadow-lg`}
                            >
                              {item.value.toString().padStart(2, '0')}
                            </motion.div>
                            
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.6, delay: 1.3 + index * 0.15 }}
                              className="text-sm font-bold text-slate-600 tracking-widest uppercase"
                            >
                              {item.label}
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Progress Bar */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.5 }}
                    className="mb-8"
                  >
                    <div className="text-center mb-4">
                      <span className="text-lg font-semibold text-slate-700">Launch Progress</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: `${((10 - timeLeft.days) / 10) * 100}%` }}
                        transition={{ duration: 1, delay: 1.6 }}
                        className="h-full bg-gradient-to-r from-senior-blue via-senior-purple to-senior-teal rounded-full shadow-lg"
                      />
                    </div>
                    <div className="text-center mt-2">
                      <span className="text-sm text-slate-600 font-medium">
                        {Math.round(((10 - timeLeft.days) / 10) * 100)}% Complete
                      </span>
                    </div>
                  </motion.div>

                  {/* Launch Message */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 1.7 }}
                    className="text-center"
                  >
                    <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-senior-blue/10 to-senior-purple/10 border border-senior-blue/20">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-3 h-3 bg-senior-blue rounded-full mr-3"
                      />
                      <span className="text-senior-blue font-bold text-lg">
                        Get Ready for Something Amazing!
                      </span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Features Preview */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-16"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="text-center mb-12"
              >
                <h3 className="text-3xl font-bold text-slate-900 mb-4">
                  What's Coming
                </h3>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Revolutionary features designed specifically for your golden years
                </p>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { icon: Heart, title: 'Health Monitoring', description: 'Smart health tracking with AI insights and personalized recommendations' },
                  { icon: Users, title: 'Family Connections', description: 'Stay connected with loved ones through easy-to-use video calls and messaging' },
                  { icon: Shield, title: 'Safety & Security', description: '24/7 monitoring with emergency alerts and fall detection technology' }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ 
                      duration: 0.8, 
                      delay: 0.8 + index * 0.2,
                      type: "spring",
                      stiffness: 80
                    }}
                    whileHover={{ 
                      y: -10,
                      scale: 1.02,
                      transition: { duration: 0.3 }
                    }}
                    className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-white/40 shadow-lg hover:shadow-2xl transition-all duration-500 group"
                  >
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.6, delay: 1 + index * 0.2 }}
                      whileHover={{ 
                        rotate: 360,
                        transition: { duration: 0.6 }
                      }}
                      className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-senior-blue to-senior-purple shadow-xl mb-6 group-hover:shadow-2xl transition-all duration-300"
                    >
                      <feature.icon className="w-10 h-10 text-white" />
                    </motion.div>
                    <motion.h4 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 1.1 + index * 0.2 }}
                      className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-senior-blue transition-colors duration-300"
                    >
                      {feature.title}
                    </motion.h4>
                    <motion.p 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 1.2 + index * 0.2 }}
                      className="text-slate-600 leading-relaxed"
                    >
                      {feature.description}
                    </motion.p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-20 space-y-8"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="text-center"
              >
                <h3 className="text-3xl font-bold text-slate-900 mb-4">
                  Be the First to Know
                </h3>
                <p className="text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
                  Join our early access list and be among the first to experience 
                  the future of senior living technology.
                </p>
              </motion.div>
              
              {/* Email Signup Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.0 }}
                className="max-w-md mx-auto"
              >
                <Card className="bg-white/90 backdrop-blur-sm border-2 border-senior-blue/20 shadow-xl hover:shadow-2xl transition-all duration-500">
                  <CardContent className="p-8">
                    <form onSubmit={handleEmailSubmit} className="space-y-6">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 1.1 }}
                      >
                        <input
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-6 py-4 border-2 border-slate-300 rounded-xl text-lg focus:border-senior-blue focus:outline-none transition-all duration-300 focus:ring-4 focus:ring-senior-blue/20"
                          required
                          disabled={isSubmitting}
                        />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 1.2 }}
                      >
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-gradient-to-r from-senior-blue to-senior-purple hover:from-senior-purple hover:to-senior-teal text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 1.3 }}
                          >
                            {isSubmitting ? 'Subscribing...' : 'Notify Me When Ready'}
                          </motion.span>
                        </Button>
                      </motion.div>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Contact Options */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.1 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                {[
                  { icon: Phone, text: 'Call +91-9028015464', variant: 'default' },
                  { icon: Mail, text: 'Email Us', variant: 'outline' },
                  { icon: Calendar, text: 'Schedule Demo', variant: 'outline' }
                ].map((button, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                    whileHover={{ 
                      scale: 1.05,
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      size="lg"
                      variant={button.variant as any}
                      className={`${
                        button.variant === 'default' 
                          ? 'bg-white text-senior-blue hover:bg-slate-100 border-2 border-senior-blue' 
                          : 'border-2 border-senior-blue text-senior-blue hover:bg-senior-blue hover:text-white'
                      } text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group`}
                    >
                      <button.icon className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                      {button.text}
                    </Button>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.3 }}
              className="mt-20"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="text-center mb-12"
              >
                <p className="text-xl text-slate-600 mb-8 font-medium">
                  Trusted by over 50,000 seniors and their families
                </p>
                <div className="flex flex-wrap justify-center items-center gap-8 text-lg text-slate-500">
                  {[
                    { icon: Shield, text: 'HIPAA Compliant', color: 'text-senior-green' },
                    { icon: Users, text: '24/7 Family Support', color: 'text-senior-blue' },
                    { icon: CheckCircle, text: '30-Day Money Back', color: 'text-senior-purple' }
                  ].map((indicator, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 1.5 + index * 0.1 }}
                      whileHover={{ 
                        scale: 1.1,
                        transition: { duration: 0.2 }
                      }}
                      className="flex items-center space-x-3 bg-white/50 backdrop-blur-sm rounded-xl px-6 py-3 border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 group"
                    >
                      <indicator.icon className={`w-6 h-6 ${indicator.color} group-hover:scale-110 transition-transform duration-300`} />
                      <span className="font-medium group-hover:text-slate-700 transition-colors duration-300">{indicator.text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
