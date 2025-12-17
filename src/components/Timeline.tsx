import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';

export function Timeline() {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const timelineData = [
    {
      year: "2021",
      title: "Foundation",
      points: [
        "Company started",
        "Industry learning",
        "Legal & operational setup"
      ],
      color: "from-orange-600 to-red-600"
    },
    {
      year: "2022",
      title: "Breakthrough",
      points: [
        "1st official contract at Vanguard",
        "Ratnam & Rajesh joined temporarily",
        "10 contracts by June 2022"
      ],
      color: "from-red-600 to-orange-500"
    },
    {
      year: "2023",
      title: "Structure",
      points: [
        "Operational consistency",
        "Rajesh & Rahul hired full-time",
        "Prep for scale"
      ],
      color: "from-orange-500 to-red-500"
    },
    {
      year: "2024",
      title: "Full Commitment & Growth",
      points: [
        "Feb 2024: Harsha full-time",
        "April 2024: Ratnam joins full time",
        "May 2024: Teja & Surya full-time",
        "50 contracts by June 2024",
        "All founders fully dedicated — no distractions",
        "2024 milestone - Akkodis (Major Vendor)"
      ],
      color: "from-red-500 to-orange-600"
    },
    {
      year: "2025",
      title: "Expansion & Excellence",
      points: [
        "Elite Technical, Beacon Hills, Maxis Group, Insight Global, Tek Systems, and Randstad (Major Vendors)",
        "Ravi Operations Director - Brought on full time to support Teja and help formalize and monitor KPIs and SLAs",
        "Overall goal shore up gaps in organization",
        "100% H1B Approval Rate"
      ],
      color: "from-orange-600 to-red-400"
    }
  ];

  return (
    <section ref={ref} className="min-h-screen py-20 px-8 bg-gradient-to-b from-[#1a0f0a] via-[#0a0a0a] to-[#1a0f0a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-0 w-1/2 h-1/2 bg-orange-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-1/2 h-1/2 bg-red-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl mb-6 text-orange-400">
            Our Journey
          </h2>
          <p className="text-xl text-gray-400">
            Five years of growth, dedication, and breakthrough moments
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-500 via-red-500 to-orange-500 transform md:-translate-x-1/2"></div>

          <div className="space-y-16">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex flex-col md:flex-row items-start gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm border border-orange-500/30 rounded-2xl p-6 md:p-8 shadow-2xl"
                  >
                    <h3 className={`text-4xl md:text-5xl bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-2`}>
                      {item.year}
                    </h3>
                    <h4 className="text-2xl md:text-3xl text-orange-300 mb-4">
                      {item.title}
                    </h4>
                    <ul className={`space-y-2 ${index % 2 === 0 ? 'md:items-end' : 'md:items-start'}`}>
                      {item.points.map((point, pIndex) => (
                        <li key={pIndex} className="text-gray-300 text-base md:text-lg">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className={`w-16 h-16 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center shadow-2xl`}
                  >
                    <div className="w-8 h-8 rounded-full bg-white"></div>
                  </motion.div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}