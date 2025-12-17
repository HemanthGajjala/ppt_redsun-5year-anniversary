import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { TrendingUp, Shield, Award, Users } from 'lucide-react';

export function EmployeeImpact() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const benefits = [
    {
      icon: TrendingUp,
      text: "More opportunities for growth"
    },
    {
      icon: Shield,
      text: "Stable company → stable jobs"
    },
    {
      icon: Award,
      text: "Performance will be rewarded"
    },
    {
      icon: Users,
      text: "New leadership tracks coming"
    }
  ];

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center py-20 px-8 bg-gradient-to-b from-[#1a0f0a] to-[#0a0a0a] relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50"></div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl mb-6 text-orange-400">
            What This Means for Employees
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ scale: 1.05 }}
                className="group"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-red-600/20 blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                  <div className="relative bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm border border-orange-500/30 rounded-2xl p-8 shadow-2xl flex items-center gap-6">
                    <div className="inline-flex p-4 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 flex-shrink-0">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-xl md:text-2xl text-gray-300 group-hover:text-white transition-colors duration-300">
                      {benefit.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600/30 to-red-600/30 blur-2xl"></div>
            <div className="relative bg-gradient-to-br from-orange-950/50 to-red-950/50 border-2 border-orange-500/50 rounded-2xl p-10 backdrop-blur-sm">
              <p className="text-2xl md:text-4xl text-orange-300">
                Everyone has a place in Redsun's future
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
