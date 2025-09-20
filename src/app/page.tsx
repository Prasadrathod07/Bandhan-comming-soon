'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, Clock, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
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
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessPopup, setShowSuccessPopup] = useState(false)
  const { toast } = useToast()

  // Set launch date to 10 days from now
  const launchDate = new Date()
  launchDate.setDate(launchDate.getDate() + 10)
  launchDate.setHours(12, 0, 0, 0)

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

    if (!name || name.trim().length < 2) {
      toast({
        title: 'Invalid Name',
        description: 'Please enter your full name',
        variant: 'destructive'
      })
      return
    }

    if (!phone || phone.trim().length < 10) {
      toast({
        title: 'Invalid Phone',
        description: 'Please enter a valid phone number',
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
          name: name.trim(),
          phone: phone.trim(),
          source: 'coming-soon'
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setShowSuccessPopup(true)
        setEmail('')
        setName('')
        setPhone('')
        setTimeout(() => setShowSuccessPopup(false), 5000)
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Success Popup */}
      {showSuccessPopup && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowSuccessPopup(false)} />
          
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="relative bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-xl rounded-3xl border border-white/30 shadow-2xl p-8 max-w-md w-full mx-4 text-center"
          >
            <button
              onClick={() => setShowSuccessPopup(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center"
            >
              <span className="text-white text-xl">×</span>
            </button>
            
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center"
            >
              <CheckCircle className="w-12 h-12 text-white" />
            </motion.div>
            
            <motion.h3
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold text-slate-900 mb-4"
            >
              Request Collected! 🎉
            </motion.h3>
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-slate-700 mb-6"
            >
              Thank you for your interest, {name || 'there'}! We'll inform you soon about our launch and connect with you directly.
            </motion.p>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm text-slate-600"
            >
              Keep an eye on your email for updates! 📧
            </motion.div>
          </motion.div>
        </motion.div>
      )}

      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-r from-purple-500/30 to-teal-500/30 rounded-full blur-3xl"
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-0 left-1/3 w-72 h-72 bg-gradient-to-r from-teal-500/30 to-blue-500/30 rounded-full blur-3xl"
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-20 p-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Link href="/">
            <Button
              variant="outline"
              className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 backdrop-blur-xl transition-all duration-500 group shadow-2xl"
            >
              <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Button>
          </Link>
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex items-center justify-center min-h-[calc(100vh-120px)] px-4 py-8">
        <div className="max-w-6xl mx-auto text-center w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, type: "spring", stiffness: 100 }}
            className="relative"
          >
            {/* Main Container */}
            <div className="relative bg-gradient-to-br from-white/10 via-white/5 to-white/10 backdrop-blur-2xl rounded-2xl sm:rounded-3xl border border-white/20 shadow-2xl p-4 sm:p-6 md:p-8 lg:p-12 overflow-hidden">
              {/* Content */}
              <div className="relative z-10 space-y-12">
                {/* Icon */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2, delay: 0.3, type: "spring", stiffness: 200 }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-2xl opacity-50 scale-150"></div>
                  
                  <div className="relative inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-teal-500 shadow-2xl mb-8">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <Clock className="w-16 h-16 text-white" />
                    </motion.div>
                  </div>
                </motion.div>

                {/* Main Heading */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.5, type: "spring", stiffness: 100 }}
                  className="space-y-6"
                >
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-black text-white leading-tight"
                  >
                    <motion.span
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.7 }}
                      className="block"
                    >
                      Coming Soon
                    </motion.span>
                    <motion.span
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.8 }}
                      className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400"
                    >
                      to Your Future
                    </motion.span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.9 }}
                    className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-white/80 max-w-5xl mx-auto leading-relaxed font-light px-4"
                  >
                    We're crafting the most advanced AI-powered platform featuring 
                    psychometric tests, personalized mentorship, life guidance, and your 
                    lifetime AI mentor. Prepare for a revolutionary experience that will 
                    transform your personal and professional journey.
                  </motion.p>
                </motion.div>


                {/* Countdown Timer */}
                <motion.div
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 1.2, delay: 1.0, type: "spring", stiffness: 100 }}
                  className="mt-16 relative"
                >
                  <div className="relative bg-gradient-to-br from-white/10 via-white/5 to-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
                    <div className="relative z-10 p-8 sm:p-12 lg:p-16">
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 1.1 }}
                        className="text-center mb-12"
                      >
                        <motion.h3
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.8, delay: 1.2 }}
                          className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 mb-6"
                        >
                          LAUNCH COUNTDOWN
                        </motion.h3>
                        
                        <motion.p
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.8, delay: 1.3 }}
                          className="text-lg sm:text-xl text-white/80 font-light"
                        >
                          The future of AI-powered personal development launches in:
                        </motion.p>
                      </motion.div>

                      {/* Countdown Numbers */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-8">
                        {[
                          { label: 'DAYS', value: timeLeft.days, color: 'from-red-500 to-pink-500' },
                          { label: 'HOURS', value: timeLeft.hours, color: 'from-orange-500 to-yellow-500' },
                          { label: 'MINUTES', value: timeLeft.minutes, color: 'from-green-500 to-emerald-500' },
                          { label: 'SECONDS', value: timeLeft.seconds, color: 'from-blue-500 to-cyan-500' }
                        ].map((item, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.3, y: 100 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ 
                              duration: 1, 
                              delay: 1.4 + index * 0.2,
                              type: "spring",
                              stiffness: 100
                            }}
                            whileHover={{ 
                              scale: 1.1,
                              y: -15,
                              transition: { duration: 0.4, type: "spring", stiffness: 300 }
                            }}
                            className="relative group"
                          >
                            <div className="relative bg-gradient-to-br from-white/20 via-white/10 to-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/30 shadow-2xl group-hover:shadow-3xl transition-all duration-700 overflow-hidden">
                              <div className="relative z-10 text-center">
                                <motion.div 
                                  key={item.value}
                                  initial={{ scale: 1.5, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
                                  className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br ${item.color} mb-3 sm:mb-4 lg:mb-6 drop-shadow-2xl`}
                                >
                                  {item.value.toString().padStart(2, '0')}
                                </motion.div>
                                
                                <motion.div
                                  initial={{ opacity: 0, y: 20 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.8, delay: 1.6 + index * 0.2 }}
                                  className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-white/90 tracking-widest uppercase"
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
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 1.9 }}
                        className="mb-8"
                      >
                        <div className="text-center mb-4">
                          <span className="text-lg sm:text-xl font-bold text-white/90">Launch Progress</span>
                        </div>
                        <div className="relative w-full bg-white/10 rounded-full h-3 overflow-hidden backdrop-blur-xl">
                          <motion.div
                            initial={{ width: "0%" }}
                            animate={{ width: `${((10 - timeLeft.days) / 10) * 100}%` }}
                            transition={{ duration: 1.5, delay: 2.0 }}
                            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-teal-500 rounded-full shadow-2xl relative overflow-hidden"
                          >
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                              animate={{ x: ['-100%', '100%'] }}
                              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            />
                          </motion.div>
                        </div>
                        <div className="text-center mt-2">
                          <span className="text-sm sm:text-base text-white/80 font-medium">
                            {Math.round(((10 - timeLeft.days) / 10) * 100)}% Complete
                          </span>
                        </div>
                      </motion.div>

                      {/* Launch Message */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 2.1 }}
                        className="text-center"
                      >
                        <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/30 backdrop-blur-xl shadow-2xl">
                          <motion.div
                            animate={{ scale: [1, 1.3, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3"
                          />
                          <span className="text-white font-bold text-lg">
                            Get Ready for Something Amazing!
                          </span>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>

                {/* Email Signup Section */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 2.5 }}
                  className="mt-20 space-y-8"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 2.6 }}
                    className="text-center"
                  >
                    <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                      Be the First to Know
                    </h3>
                    <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
                      Join our exclusive early access list and be among the first to experience 
                      the future of AI-powered personal development, psychometric testing, and 
                      lifetime mentorship guidance.
                    </p>
                  </motion.div>
                  
                  {/* Email Signup Form */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 2.7 }}
                    className="max-w-lg mx-auto"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-teal-500/30 rounded-3xl blur-2xl scale-110"></div>
                      
                      <div className="relative bg-gradient-to-br from-white/20 via-white/10 to-white/5 backdrop-blur-2xl rounded-3xl border border-white/30 shadow-2xl p-8">
                        <form onSubmit={handleEmailSubmit} className="space-y-6">
                          {/* Name Field */}
                          <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 2.8 }}
                          >
                            <input
                              type="text"
                              placeholder="Enter your full name"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className="w-full px-6 py-4 bg-white/10 border-2 border-white/30 rounded-2xl text-lg text-white placeholder-white/60 focus:border-blue-500 focus:outline-none transition-all duration-500 focus:ring-4 focus:ring-blue-500/30 backdrop-blur-xl"
                              required
                              disabled={isSubmitting}
                            />
                          </motion.div>

                          {/* Email Field */}
                          <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 2.9 }}
                          >
                            <input
                              type="email"
                              placeholder="Enter your email address"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full px-6 py-4 bg-white/10 border-2 border-white/30 rounded-2xl text-lg text-white placeholder-white/60 focus:border-blue-500 focus:outline-none transition-all duration-500 focus:ring-4 focus:ring-blue-500/30 backdrop-blur-xl"
                              required
                              disabled={isSubmitting}
                            />
                          </motion.div>

                          {/* Phone Field */}
                          <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 3.0 }}
                          >
                            <input
                              type="tel"
                              placeholder="Enter your phone number"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="w-full px-6 py-4 bg-white/10 border-2 border-white/30 rounded-2xl text-lg text-white placeholder-white/60 focus:border-blue-500 focus:outline-none transition-all duration-500 focus:ring-4 focus:ring-blue-500/30 backdrop-blur-xl"
                              required
                              disabled={isSubmitting}
                            />
                          </motion.div>
                          
                          <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 3.1 }}
                          >
                            <Button
                              type="submit"
                              disabled={isSubmitting}
                              className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-teal-500 hover:from-teal-500 hover:via-blue-500 hover:to-purple-500 text-white text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 group hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed py-6"
                            >
                              <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.8, delay: 3.2 }}
                              >
                                {isSubmitting ? 'Subscribing...' : 'Notify Me When Ready'}
                              </motion.span>
                            </Button>
                          </motion.div>
                        </form>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}