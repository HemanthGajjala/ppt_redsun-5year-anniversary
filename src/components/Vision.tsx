import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Target, TrendingUp, Shield, Rocket } from 'lucide-react';
import logo from 'figma:asset/76ea8de0195c8bc5ae58d998c9d2cb344c17a267.png';

export function Vision() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const pillars = [
    {
      icon: Rocket,
      title: "Geographic Expansion",
      text: "Full India operations with HR, Recruiting, Accounting & backup systems"
    },
    {
      icon: TrendingUp,
      title: "Revenue Growth",
      text: "Better clients and higher-margin contracts driving profitability"
    },
    {
      icon: Shield,
      title: "Operational Excellence",
      text: "Strong operational structure and leadership at every level"
    },
    {
      icon: Target,
      title: "Service Diversification",
      text: "Expanding beyond Java and Data Engineering into new domains"
    }
  ];

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center py-20 px-8 bg-gradient-to-b from-[#1a0f0a] via-[#0a0a0a] to-[#1a0f0a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl"></div>
      </div>

      {/* Subtle logo watermark */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-5">
        <img src={logo} alt="" className="h-[500px] w-auto object-contain" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl mb-6 text-orange-400">
            Vision
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 mb-4">
            Next 5 Years
          </p>
        </motion.div>

        {/* Main Goal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600/30 to-red-600/30 blur-2xl"></div>
            <div className="relative bg-gradient-to-br from-orange-950/50 to-red-950/50 border-2 border-orange-500/50 rounded-3xl p-12 text-center backdrop-blur-sm">
              <div className="inline-flex p-6 rounded-2xl bg-gradient-to-r from-orange-600 to-red-600 mb-6">
                <Target className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-6xl md:text-8xl bg-gradient-to-r from-orange-400 via-red-400 to-orange-500 bg-clip-text text-transparent mb-4">
                $50M Revenue
              </h3>
              <p className="text-2xl md:text-3xl text-orange-300">
                by 2027
              </p>
            </div>
          </div>
        </motion.div>

        {/* Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-12"
        >
          <h4 className="text-3xl md:text-4xl text-orange-300 text-center mb-10">
            Strategic Pillars
          </h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group h-full"
                >
                  <div className="relative h-full">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-red-600/20 blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                    <div className="relative bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm border border-orange-500/30 rounded-2xl p-6 shadow-2xl h-full flex flex-col">
                      <div className="inline-flex p-4 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 mb-4 self-start">
                        <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                      </div>
                      <h5 className="text-xl text-orange-300 mb-3">
                        {pillar.title}
                      </h5>
                      <p className="text-base text-gray-300 flex-grow">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <p className="text-xl md:text-2xl text-orange-300/80 italic">
            "The next phase is built on focus, structure, and scale."
          </p>
        </motion.div>
      </div>
    </section>
  );
}