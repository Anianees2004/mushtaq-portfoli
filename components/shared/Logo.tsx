import Link from 'next/link';
import { motion } from 'framer-motion';

interface LogoProps {
  className?: string;
  href?: string;
  variant?: 'light' | 'dark';
}

export default function Logo({ className = '', href = '/', variant = 'light' }: LogoProps) {
  const isLight = variant === 'light';
  const textColor = isLight ? 'text-white' : 'text-gray-900';
  const separatorColor = isLight ? 'bg-white' : 'bg-gray-900';
  const underlineColor = isLight ? 'bg-white' : 'bg-gray-900';

  const logoContent = (
    <motion.div
      className={`flex items-center ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      {/* MUSHTAQ in red box */}
      <motion.div
        className="bg-red-600 px-3 py-2"
        whileHover={{ backgroundColor: '#dc2626', boxShadow: '0 0 20px rgba(220, 38, 38, 0.5)' }}
        transition={{ duration: 0.3 }}
      >
        <span className="text-white font-bold text-xl uppercase tracking-tight">MUSHTAQ</span>
      </motion.div>
      {/* Vertical separator line */}
      <motion.div
        className={`w-px h-8 ${separatorColor} mx-1`}
        whileHover={{ scaleY: 1.2 }}
        transition={{ duration: 0.2 }}
      />
      {/* STUDIOS with double underline */}
      <div className="relative">
        <span className={`${textColor} font-bold text-xl uppercase tracking-tight`}>STUDIOS</span>
        <motion.div
          className="absolute bottom-0 left-0 right-0"
          initial={{ scaleX: 1 }}
          whileHover={{ scaleX: 1.1 }}
          transition={{ duration: 0.3 }}
        >
          <div className={`h-0.5 ${underlineColor} mb-0.5`} />
          <div className={`h-0.5 ${underlineColor}`} />
        </motion.div>
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block">
        {logoContent}
      </Link>
    );
  }

  return logoContent;
}

