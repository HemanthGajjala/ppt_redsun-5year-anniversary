import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import logo from 'figma:asset/76ea8de0195c8bc5ae58d998c9d2cb344c17a267.png';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-md border-b border-orange-500/30' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Redsun Solutions Logo" className="h-12 w-auto object-contain" />
        </div>
        <div className="text-orange-300 text-sm">
          5 Year Anniversary
        </div>
      </div>
    </motion.header>
  );
}