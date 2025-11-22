'use client';

import { useState } from 'react';
import Navigation from '@/components/client/Navigation';
import { Mail, Phone, MapPin, Instagram, MessageCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const contactCards = [
  {
    icon: Mail,
    title: 'Email',
    value: 'mushtakhsd@gmail.com',
    href: 'mailto:mushtakhsd@gmail.com',
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+91 63009 39656',
    href: 'tel:+916300939656',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Nellore, India',
  },
  {
    icon: Instagram,
    title: 'Instagram',
    value: '@mushtaq.studios',
    href: 'https://www.instagram.com/mushtakh_0_9?igsh=MThjMm5qd29nd2t4Zg==',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    value: 'Chat on WhatsApp',
    href: 'https://wa.me/916300939656',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      let data: any = { success: false };

      if (response.ok) {
        const contentType = response.headers.get('content-type');
        if (contentType?.includes('application/json')) {
          try {
            const text = await response.text();
            if (text && text.trim()) {
              data = JSON.parse(text);
            } else {
              throw new Error('Empty response from server');
            }
          } catch (parseError) {
            console.error('JSON parse error:', parseError);
            throw new Error('Invalid response from server. Please try again.');
          }
        } else {
          const text = await response.text().catch(() => '');
          throw new Error(`Server returned ${contentType || 'unknown format'}. ${text.substring(0, 100)}`);
        }
      } else {
        // Try to get error message from response
        try {
          const text = await response.text();
          if (text) {
            const errorData = JSON.parse(text);
            throw new Error(errorData.error || `Server error: ${response.status}`);
          }
        } catch {
          throw new Error(`Server error: ${response.status} ${response.statusText}`);
        }
      }

      if (!data.success) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch (error: unknown) {
      setStatus('error');
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to send your message right now. Please try again later.'
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white">
      <Navigation />

      <div className="pt-28 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="uppercase tracking-[0.35em] text-sm text-gray-400 mb-4">Let’s connect</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Tell Me About Your <span className="text-red-500">Vision</span>
            </h1>
            <p className="text-gray-300">
              Share your story and I’ll capture it with colours, emotions, and intention. I reply to
              most messages within 24 hours.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gray-900/50 p-8 backdrop-blur">
                <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-red-600/40 blur-3xl opacity-70" />
                <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-blue-500/40 blur-3xl opacity-70" />
                <div className="relative space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-gray-200">
                    <Sparkles className="w-4 h-4" />
                    Available for bookings
                  </div>
                  <h2 className="text-3xl font-bold">Book me for your next story</h2>
                  <p className="text-gray-300">
                    From portraits and weddings to creative concept shoots, I’d love to be part of your journey.
                    Send me the details and let’s make something unforgettable.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contactCards.map(({ icon: Icon, title, value, href }, index) => {
                  const cardContent = (
                    <div className="flex items-center gap-3">
                      <motion.div
                        className="rounded-full bg-white/10 p-3 text-red-400"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-gray-400">{title}</p>
                        <p className="text-lg font-semibold text-white">{value}</p>
                      </div>
                    </div>
                  );

                  const isExternal = href?.startsWith('http');

                  return (
                    <motion.div
                      key={title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      whileHover={{ y: -6, scale: 1.03, boxShadow: '0 10px 30px rgba(220, 38, 38, 0.3)' }}
                      className="rounded-2xl border border-white/10 bg-gray-900/60 p-5 transition-all cursor-pointer"
                    >
                      {href ? (
                        <a
                          href={href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          className="block"
                        >
                          {cardContent}
                        </a>
                      ) : (
                        cardContent
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-white/10 bg-gray-900/60 backdrop-blur p-8 shadow-2xl"
            >
              <h2 className="text-2xl font-semibold mb-2">Send a Message</h2>
              <p className="text-sm text-gray-400 mb-6">
                Please share as many details as you can so I can respond with the right package.
              </p>
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-[0.3em] text-gray-400 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder-gray-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/40 transition-all hover:border-white/20"
                    placeholder="Your full name"
                    minLength={3}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.3em] text-gray-400 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder-gray-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/40 transition-all hover:border-white/20"
                    placeholder="you@email.com"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-[0.3em] text-gray-400 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={6}
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder-gray-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/40 transition-all hover:border-white/20 resize-none"
                    placeholder="Tell me about your shoot, date, location, mood..."
                    minLength={20}
                  />
                </motion.div>

                <AnimatePresence>
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      className="rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200" 
                      role="alert"
                    >
                      {errorMessage}
                    </motion.div>
                  )}
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      className="rounded-2xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-200" 
                      role="status"
                    >
                      Thank you! Your message was sent successfully. I'll reply soon.
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  type="submit"
                  whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
                  whileTap={{ scale: status === 'loading' ? 1 : 0.98 }}
                  disabled={status === 'loading'}
                  className="w-full rounded-2xl bg-gradient-to-r from-red-600 to-pink-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-lg shadow-red-600/30 transition disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}


