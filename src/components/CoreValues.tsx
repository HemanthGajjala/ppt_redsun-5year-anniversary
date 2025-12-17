import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Zap, Users, TrendingUp, BookOpen } from 'lucide-react';

export function CoreValues() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const values = [
    {
      icon: Zap,
      title: "Hard Work & Hustle",
      description: "Built one submission at a time",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Users,
      title: "Teamwork & Collaboration",
      description: "US & India succeed together",
      color: "from-red-500 to-orange-600"
    },
    {
      icon: TrendingUp,
      title: "Continuous Improvement",
      description: "Every challenge made us better",
      color: "from-orange-600 to-red-400"
    },
    {
      icon: BookOpen,
      title: "Learning & Growth Mindset",
      description: "We grow people, not just revenue",
      color: "from-red-400 to-orange-500"
    }
  ];

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center py-20 px-8 bg-gradient-to-b from-[#1a0f0a] to-[#0a0a0a] relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50"></div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl mb-6 text-orange-400">
            Core Values
          </h2>
          <p className="text-xl text-gray-400">
            The principles that drive us forward
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-red-600/20 blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                <div className={`relative bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm border border-orange-500/30 rounded-2xl p-8 shadow-2xl overflow-hidden`}>
                  {/* Animated background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  
                  <div className="relative z-10">
                    <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${value.color} mb-4`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl md:text-3xl text-orange-300 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-lg text-gray-300">
                      {value.description}
                    </p>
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
