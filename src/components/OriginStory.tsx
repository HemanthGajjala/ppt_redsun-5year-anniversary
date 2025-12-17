import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';

export function OriginStory() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const points = [
    "Started Redsun to help people who needed opportunities",
    "First employees were relatives struggling in the market",
    "Used citizenship privilege to create opportunity",
    "Founded by Harsha, Teja, & Surya",
    "Built everything while working full-time jobs",
    "Learned staffing from scratch",
    "Handled HR, payroll, submissions, onboarding ourselves"
  ];

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center py-20 px-8 bg-gradient-to-b from-[#0a0a0a] to-[#1a0f0a] relative">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50"></div>
      
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl mb-6 text-orange-400">
            Origin Story
          </h2>
        </motion.div>

        <div className="grid gap-6 mb-12">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex items-start gap-4 group"
            >
              <div className="mt-1 flex-shrink-0">
                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500 group-hover:scale-150 transition-transform duration-300"></div>
              </div>
              <p className="text-lg md:text-xl text-gray-300 group-hover:text-white transition-colors duration-300">
                {point}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-red-600/20 blur-xl"></div>
          <blockquote className="relative bg-gradient-to-br from-orange-950/50 to-red-950/50 border border-orange-500/30 rounded-2xl p-8 md:p-12 text-center backdrop-blur-sm">
            <p className="text-2xl md:text-4xl text-orange-300 italic leading-relaxed">
              "Redsun started as a way to help people — not just build a company."
            </p>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}