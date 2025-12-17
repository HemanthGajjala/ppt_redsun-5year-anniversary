import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';

export function Culture() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const culturePoints = [
    "Fast-growing environment",
    "Opportunity for everyone",
    "Merit-based growth",
    "Continuous learning"
  ];

  const executionPoints = [
    "HR & Onboarding Specialist (India)",
    "OPT/CPT training",
    "Bench sales process improvements",
    "Recruiter training",
    "Better performance metrics",
    "SOPs & documentation"
  ];

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center py-20 px-8 bg-gradient-to-b from-[#0a0a0a] to-[#1a0f0a] relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50"></div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl mb-6 text-orange-400">
            Culture & People Development
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Culture */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-red-600/20 blur-xl"></div>
              <div className="relative bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm border border-orange-500/30 rounded-2xl p-8 shadow-2xl">
                <h3 className="text-3xl md:text-4xl text-orange-300 mb-8">
                  Culture
                </h3>
                <div className="space-y-4">
                  {culturePoints.map((point, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      className="flex items-center gap-4 group"
                    >
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500 group-hover:scale-150 transition-transform duration-300"></div>
                      <p className="text-lg md:text-xl text-gray-300 group-hover:text-white transition-colors duration-300">
                        {point}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Execution */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-orange-600/20 blur-xl"></div>
              <div className="relative bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm border border-orange-500/30 rounded-2xl p-8 shadow-2xl">
                <h3 className="text-3xl md:text-4xl text-orange-300 mb-8">
                  Execution
                </h3>
                <div className="space-y-4">
                  {executionPoints.map((point, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                      className="flex items-center gap-4 group"
                    >
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-red-500 to-orange-500 group-hover:scale-150 transition-transform duration-300"></div>
                      <p className="text-lg md:text-xl text-gray-300 group-hover:text-white transition-colors duration-300">
                        {point}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
