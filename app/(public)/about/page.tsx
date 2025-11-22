'use client';

import Navigation from '@/components/client/Navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';

const skills = [
  'Portraits',
  'Events',
  'Weddings',
  'Street & Travel Photography',
  'Creative Concept Shoots',
];

const values = [
  'Clear communication',
  'Professional editing',
  'Fast delivery',
  'Affordable, customised packages',
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white">
      <Navigation />

      <div className="pt-28 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Profile + card */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative flex justify-center"
            >
              {/* Glow background */}
              <motion.div
                className="absolute -inset-6 bg-gradient-to-tr from-red-600/40 via-purple-500/40 to-blue-500/40 blur-3xl opacity-60"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.6, 0.8, 0.6],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                className="relative bg-gray-900/80 border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-lg"
              >
                <div className="flex flex-col items-center space-y-5">
                  <motion.div
                    whileHover={{ scale: 1.03, rotate: -1.5 }}
                    whileTap={{ scale: 0.97 }}
                    className="relative w-52 h-52 md:w-64 md:h-64 rounded-3xl overflow-hidden shadow-xl cursor-pointer group"
                  >
                    {/* IMPORTANT: save your photo as /public/mushtaq-profile.jpg */}
                    <Image
                      src="/mushtaq-profile.jpg"
                      alt="Mushtaq holding a camera"
                      fill
                      priority
                      sizes="(max-width: 768px) 208px, 256px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                  </motion.div>

                  <div className="text-center space-y-2">
                    <motion.h1
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-3xl md:text-4xl font-bold tracking-tight"
                    >
                      About <span className="text-red-500">Me</span>
                    </motion.h1>
                    <p className="text-sm uppercase tracking-[0.25em] text-gray-400">
                      Mushtaq · Photographer · Nellore
                    </p>
                  </div>

                  <motion.a
                    href="/contact"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.97, y: 0 }}
                    className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-red-600 text-sm font-semibold tracking-wide shadow-lg shadow-red-600/30 hover:bg-red-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-500 focus-visible:ring-offset-gray-950"
                  >
                    <motion.span
                      animate={{ x: [0, 3, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      Let&apos;s create something memorable
                    </motion.span>
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>

            {/* Text content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <p className="text-lg md:text-xl leading-relaxed text-gray-200">
                  Hi, I&apos;m <span className="font-semibold text-white">Mushtaq</span>, a passionate
                  photographer from <span className="font-semibold text-white">Nellore</span> who loves
                  capturing people, emotions, and real moments. Photography is more than just a skill
                  for me — it&apos;s my way of telling stories that stay alive forever.
                </p>
                <p className="text-gray-300">
                  My work focuses on portraits, events, weddings, street &amp; travel photography, and
                  creative concept shoots. I enjoy working with natural light, clean compositions, and
                  colours that feel real and expressive.
                </p>
                <p className="text-gray-300">
                  My goal is always to make you feel comfortable and confident in front of the camera so
                  your true personality shines through.
                </p>
              </div>

              {/* Skills grid */}
              <div>
                <h2 className="text-sm font-semibold tracking-[0.25em] text-gray-400 mb-3">
                  MY WORK FOCUSES ON
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {skills.map((item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, x: 6, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                      className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3 backdrop-blur-sm cursor-default transition-colors"
                    >
                      <motion.span
                        className="inline-flex h-2 w-2 rounded-full bg-red-500 shadow-[0_0_12px_rgba(248,113,113,0.8)]"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                      />
                      <span className="text-sm font-medium text-gray-100">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Values / promises */}
              <div>
                <h2 className="text-sm font-semibold tracking-[0.25em] text-gray-400 mb-3">
                  WHAT YOU CAN EXPECT
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {values.map((value, index) => (
                    <motion.div
                      key={value}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -4, boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)' }}
                      className="rounded-xl bg-gray-900/70 border border-white/5 px-4 py-3 text-sm text-gray-200 shadow-md shadow-black/40 cursor-default transition-all"
                    >
                      {value}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-16 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5 pt-8"
          >
            <p className="text-gray-300 max-w-2xl">
              Over the years, I&apos;ve worked with individuals, students, small businesses, and local
              events — delivering photos that people love to keep and share.
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05, x: 4 }}
              whileTap={{ scale: 0.97, x: 0 }}
              className="inline-flex items-center justify-center rounded-full border border-red-500/70 bg-gradient-to-r from-red-600 to-pink-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-600/40 hover:from-red-500 hover:to-pink-400 transition-colors"
            >
              Book a Session
            </motion.a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}


