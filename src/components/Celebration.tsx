import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { PartyPopper, Sparkles, Music, Award } from 'lucide-react';
import logo from 'figma:asset/76ea8de0195c8bc5ae58d998c9d2cb344c17a267.png';

interface CelebrationProps {
  onGoToAwards: () => void;
}

export function Celebration({ onGoToAwards }: CelebrationProps) {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center py-20 px-8 bg-gradient-to-b from-[#0a0a0a] to-[#1a0f0a] relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.6, 0.3, 0.6],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      {/* Rotating logo in background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <img
          src={logo}
          alt=""
          className="h-[600px] w-auto object-contain"
        />
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Floating icons */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-20 left-20"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <PartyPopper className="w-16 h-16 text-orange-400" />
          </motion.div>
          <motion.div
            className="absolute top-32 right-32"
            animate={{
              y: [0, -15, 0],
              rotate: [0, -10, 0]
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          >
            <Sparkles className="w-12 h-12 text-red-400" />
          </motion.div>
          <motion.div
            className="absolute bottom-32 left-1/4"
            animate={{
              y: [0, -25, 0],
              rotate: [0, 15, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          >
            <Music className="w-14 h-14 text-orange-500" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        >
          <h2 className="text-7xl md:text-9xl mb-8">
            <motion.span
              className="inline-block bg-gradient-to-r from-orange-400 via-red-400 to-orange-500 bg-clip-text text-transparent"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              🎉
            </motion.span>
            <span className="mx-4 bg-gradient-to-r from-orange-400 via-red-400 to-orange-500 bg-clip-text text-transparent">
              Let's Celebrate!
            </span>
            <motion.span
              className="inline-block bg-gradient-to-r from-orange-400 via-red-400 to-orange-500 bg-clip-text text-transparent"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            >
              🎉
            </motion.span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12"
        >
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600/40 to-red-600/40 blur-2xl"></div>
            <div className="relative bg-gradient-to-br from-orange-950/60 to-red-950/60 border-2 border-orange-500/60 rounded-3xl p-12 md:p-16 backdrop-blur-sm">
              <p className="text-3xl md:text-5xl text-orange-200 leading-relaxed">
                Let's celebrate how far we've come —<br />
                and where we're headed!
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 flex flex-col items-center gap-8"
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="inline-flex p-8 rounded-full bg-gradient-to-r from-orange-600 to-red-600 shadow-2xl"
          >
            <PartyPopper className="w-16 h-16 text-white" />
          </motion.div>

          {/* Awards Button */}
          <motion.button
            onClick={onGoToAwards}
            className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-full shadow-2xl hover:shadow-orange-500/50 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 0 20px rgba(251, 146, 60, 0.5)',
                '0 0 40px rgba(251, 146, 60, 0.8)',
                '0 0 20px rgba(251, 146, 60, 0.5)',
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Award className="w-8 h-8 text-white" />
            <span className="text-2xl text-white">Proceed to Awards Ceremony</span>
            <Award className="w-8 h-8 text-white" />
          </motion.button>
        </motion.div>

        {/* Confetti-like elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                background: i % 2 === 0 ? '#f97316' : '#ef4444',
                left: `${Math.random() * 100}%`,
                top: `-10%`,
              }}
              animate={{
                y: ['0vh', '110vh'],
                x: [0, Math.random() * 100 - 50],
                rotate: [0, 360],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "linear"
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}