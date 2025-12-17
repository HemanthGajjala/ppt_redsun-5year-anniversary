import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Hammer, Shield, Briefcase } from 'lucide-react';

export function Challenges() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const challenges = [
    {
      icon: Hammer,
      title: "Building From Scratch",
      points: [
        "No HR, no structure",
        "Slowly building a real organization"
      ]
    },
    {
      icon: Shield,
      title: "Immigration Challenges",
      points: [
        "H1B, OPT, CPT complexity",
        "Trump administration pressure",
        "Stayed compliant, supported people"
      ]
    },
    {
      icon: Briefcase,
      title: "Client Evolution",
      points: [
        "Early contracts ≠ ideal",
        "Shift to better clients & margins"
      ]
    }
  ];

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center py-20 px-8 bg-gradient-to-b from-[#0a0a0a] via-[#1a0f0a] to-[#0a0a0a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-orange-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl mb-6 text-orange-400">
            Challenges Overcome
          </h2>
          <p className="text-xl text-gray-400">
            Every obstacle made us stronger
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {challenges.map((challenge, index) => {
            const Icon = challenge.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group"
              >
                <div className="relative h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-red-600/20 blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                  <div className="relative bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm border border-orange-500/30 rounded-2xl p-8 shadow-2xl h-full flex flex-col">
                    <div className="inline-flex p-4 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 mb-6 self-start">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl text-orange-300 mb-6">
                      {challenge.title}
                    </h3>
                    
                    <ul className="space-y-3 flex-1">
                      {challenge.points.map((point, pIndex) => (
                        <li key={pIndex} className="flex items-start gap-3">
                          <div className="mt-2 w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex-shrink-0"></div>
                          <span className="text-gray-300 text-base md:text-lg">
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
