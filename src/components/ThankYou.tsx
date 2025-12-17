import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Heart } from 'lucide-react';
import logo from 'figma:asset/76ea8de0195c8bc5ae58d998c9d2cb344c17a267.png';

export function ThankYou() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const teams = [
    "US team",
    "India team",
    "Consultants"
  ];

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center py-20 px-8 bg-gradient-to-b from-[#0a0a0a] via-[#1a0f0a] to-[#0a0a0a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-orange-600 to-transparent rounded-full blur-3xl"></div>
      </div>

      {/* Subtle logo watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <img src={logo} alt="" className="h-96 w-auto object-contain" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="inline-flex p-6 rounded-full bg-gradient-to-r from-orange-600 to-red-600 mb-8">
            <Heart className="w-16 h-16 text-white" fill="white" />
          </div>
          <h2 className="text-6xl md:text-8xl mb-8 bg-gradient-to-r from-orange-400 via-red-400 to-orange-500 bg-clip-text text-transparent">
            Thank You
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <p className="text-2xl md:text-4xl text-orange-300 mb-8">
            To the entire Redsun team
          </p>
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {teams.map((team, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 rounded-full"
              >
                <span className="text-xl md:text-2xl text-white">
                  {team}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600/30 to-red-600/30 blur-2xl"></div>
            <div className="relative bg-gradient-to-br from-orange-950/50 to-red-950/50 border-2 border-orange-500/50 rounded-3xl p-10 md:p-16 backdrop-blur-sm">
              <p className="text-2xl md:text-4xl text-orange-200 leading-relaxed">
                "Redsun exists because of your effort, belief, and commitment."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}