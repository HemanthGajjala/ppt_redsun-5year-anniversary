import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Award, Star, ArrowLeft, Sparkles, ChevronLeft, ChevronRight, Crown, Zap, Play, Pause, Volume2 } from 'lucide-react';

interface AwardData {
  name: string;
  winner: string;
  icon: 'trophy' | 'award' | 'star';
  audioUrl: string;
}

interface AwardsProps {
  onBack: () => void;
}

export function Awards({ onBack }: AwardsProps) {
  const [currentAwardIndex, setCurrentAwardIndex] = useState(0);
  const [revealedAwards, setRevealedAwards] = useState<Set<number>>(new Set());
  const [isRevealing, setIsRevealing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentAudioName, setCurrentAudioName] = useState('');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.volume = 0.7;
    
    // Listen for audio end
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentAudioName('');
    };
    
    audioRef.current.addEventListener('ended', handleEnded);
    
    return () => {
      if (audioRef.current) {
        audioRef.current.removeEventListener('ended', handleEnded);
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const awards: AwardData[] = [
    {
      name: "Business Impact Recognition",
      winner: "Mustafa",
      icon: "trophy",
      audioUrl: '/audio/award1.mp3'
    },
    {
      name: "Business Impact Recognition - Runner up",
      winner: "Srisailam",
      icon: "award",
      audioUrl: '/audio/award2.mp3'
    },
    {
      name: "Highest Placements 2025",
      winner: "Mustafa",
      icon: "star",
      audioUrl: '/audio/award3.mp3'
    },
    {
      name: "Efficiency Champion",
      winner: "Venkatesh",
      icon: "trophy",
      audioUrl: '/audio/award4.mp3'
    },
    {
      name: "Multitask Maestro Award",
      winner: "Rajesh Dokula",
      icon: "award",
      audioUrl: '/audio/award5.mp3'
    },
    {
      name: "Professionalism & Precision Award",
      winner: "Rahul",
      icon: "star",
      audioUrl: '/audio/award6.mp3'
    }
  ];

  const playRevealSound = (audioUrl: string, awardName: string) => {
    if (audioRef.current) {
      audioRef.current.src = audioUrl;
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
      setIsPlaying(true);
      setCurrentAudioName(awardName);
    }
  };

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch(e => console.log('Audio play failed:', e));
        setIsPlaying(true);
      }
    }
  };

  const handleReveal = () => {
    if (!revealedAwards.has(currentAwardIndex)) {
      playRevealSound(awards[currentAwardIndex].audioUrl, awards[currentAwardIndex].name);
      setIsRevealing(true);
      
      setTimeout(() => {
        const newRevealed = new Set(revealedAwards);
        newRevealed.add(currentAwardIndex);
        setRevealedAwards(newRevealed);
        setIsRevealing(false);
      }, 100);
    }
  };

  const goToNext = () => {
    if (currentAwardIndex < awards.length - 1) {
      setCurrentAwardIndex(currentAwardIndex + 1);
    }
  };

  const goToPrevious = () => {
    if (currentAwardIndex > 0) {
      setCurrentAwardIndex(currentAwardIndex - 1);
    }
  };

  const currentAward = awards[currentAwardIndex];
  const isRevealed = revealedAwards.has(currentAwardIndex);
  const allRevealed = revealedAwards.size === awards.length;

  const getIcon = (iconType: string, className: string = "w-32 h-32") => {
    switch (iconType) {
      case 'trophy':
        return <Trophy className={className} strokeWidth={1.5} />;
      case 'award':
        return <Award className={className} strokeWidth={1.5} />;
      case 'star':
        return <Star className={className} strokeWidth={1.5} fill="currentColor" />;
      default:
        return <Trophy className={className} strokeWidth={1.5} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#1a0f0a] to-[#0a0a0a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-600 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      {/* Elegant flash effect on reveal */}
      <AnimatePresence>
        {isRevealing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.15, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 z-40 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="relative z-10 pt-8 px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between mb-8">
          <motion.button
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 rounded-full hover:from-orange-500 hover:to-red-500 transition-all duration-300 shadow-lg hover:shadow-orange-500/50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Presentation
          </motion.button>

          {/* Progress indicator */}
          <div className="flex gap-3">
            {awards.map((_, index) => (
              <motion.div
                key={index}
                className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
                  index === currentAwardIndex 
                    ? 'w-12 bg-gradient-to-r from-orange-500 to-red-500' 
                    : revealedAwards.has(index)
                    ? 'bg-yellow-500'
                    : 'bg-gray-600'
                }`}
                onClick={() => setCurrentAwardIndex(index)}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h1 className="text-6xl md:text-8xl mb-4 bg-gradient-to-r from-orange-400 via-red-400 to-orange-400 bg-clip-text text-transparent">
            2025 Awards
          </h1>
          <p className="text-xl md:text-2xl text-gray-400">
            Award {currentAwardIndex + 1} of {awards.length}
          </p>
        </motion.div>
      </div>

      {/* Main Award Display */}
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-300px)] px-8">
        {/* Navigation Buttons */}
        <motion.button
          onClick={goToPrevious}
          disabled={currentAwardIndex === 0}
          className={`absolute left-8 top-1/2 -translate-y-1/2 p-4 rounded-full bg-gradient-to-r from-orange-600 to-red-600 shadow-2xl ${
            currentAwardIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110'
          }`}
          whileHover={currentAwardIndex > 0 ? { scale: 1.1 } : {}}
          whileTap={currentAwardIndex > 0 ? { scale: 0.95 } : {}}
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </motion.button>

        <motion.button
          onClick={goToNext}
          disabled={currentAwardIndex === awards.length - 1}
          className={`absolute right-8 top-1/2 -translate-y-1/2 p-4 rounded-full bg-gradient-to-r from-orange-600 to-red-600 shadow-2xl ${
            currentAwardIndex === awards.length - 1 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110'
          }`}
          whileHover={currentAwardIndex < awards.length - 1 ? { scale: 1.1 } : {}}
          whileTap={currentAwardIndex < awards.length - 1 ? { scale: 0.95 } : {}}
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </motion.button>

        {/* Award Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentAwardIndex}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="max-w-3xl w-full relative"
          >
            {/* Professional particle effects on reveal */}
            {isRevealed && (
              <>
                {/* Elegant rising particles */}
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute left-1/2 bottom-0 pointer-events-none"
                    style={{
                      x: (Math.random() - 0.5) * 400,
                    }}
                    initial={{ 
                      y: 0,
                      opacity: 0,
                      scale: 0
                    }}
                    animate={{ 
                      y: -600,
                      opacity: [0, 0.8, 0],
                      scale: [0, 1, 0.5]
                    }}
                    transition={{ 
                      duration: 2.5,
                      ease: "easeOut",
                      delay: i * 0.05
                    }}
                  >
                    <Sparkles 
                      className="w-4 h-4 text-yellow-400" 
                      fill="currentColor"
                    />
                  </motion.div>
                ))}
              </>
            )}

            <motion.div
              className={`relative bg-gradient-to-br from-gray-900/95 to-gray-800/95 backdrop-blur-sm border-2 rounded-[3rem] p-16 flex flex-col items-center justify-center transition-all duration-700 overflow-hidden ${
                isRevealed 
                  ? 'border-yellow-500/80 shadow-[0_0_60px_rgba(234,179,8,0.4)]' 
                  : 'border-orange-500/40 shadow-[0_0_40px_rgba(249,115,22,0.3)]'
              }`}
              animate={isRevealing ? {
                borderColor: ['rgba(249, 115, 22, 0.4)', 'rgba(234, 179, 8, 0.8)', 'rgba(234, 179, 8, 0.8)'],
              } : {}}
              transition={isRevealing ? {
                duration: 0.8,
                ease: "easeOut"
              } : {}}
              style={{
                minHeight: '600px'
              }}
            >
              {/* Elegant glowing background on reveal */}
              {isRevealed && (
                <>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-orange-500/10 to-red-500/10"
                    animate={{
                      opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  
                  {/* Subtle rotating accent lines */}
                  <motion.div
                    className="absolute inset-0 opacity-20"
                    animate={{
                      rotate: 360
                    }}
                    transition={{
                      duration: 30,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  >
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute top-1/2 left-1/2 w-1 h-full bg-gradient-to-t from-yellow-400/30 to-transparent"
                        style={{
                          transformOrigin: 'top center',
                          transform: `rotate(${i * 45}deg)`,
                        }}
                      />
                    ))}
                  </motion.div>
                </>
              )}

              {/* Professional sparkle accents */}
              {isRevealed && (
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute"
                      style={{
                        left: `${15 + (i * 12)}%`,
                        top: `${20 + (i % 3) * 25}%`,
                      }}
                      animate={{
                        scale: [0, 1.2, 0],
                        opacity: [0, 0.6, 0]
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        delay: i * 0.3,
                        ease: "easeInOut"
                      }}
                    >
                      <Zap className="w-5 h-5 text-yellow-400" fill="currentColor" />
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Award Icon */}
              <motion.div
                animate={isRevealed ? { 
                  scale: [1, 1.3, 1.15],
                  y: [0, -10, 0]
                } : {}}
                transition={{ 
                  duration: 1.2,
                  ease: "easeOut"
                }}
                className={`mb-12 relative z-10 transition-all duration-700 ${
                  isRevealed ? 'text-yellow-400' : 'text-orange-500'
                }`}
              >
                {getIcon(currentAward.icon)}
                {isRevealed && (
                  <>
                    <motion.div
                      className="absolute inset-0 blur-xl"
                      animate={{
                        opacity: [0.3, 0.6, 0.3],
                        scale: [1, 1.2, 1]
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      {getIcon(currentAward.icon)}
                    </motion.div>
                    {/* Crown accent for winners */}
                    <motion.div
                      initial={{ opacity: 0, y: 20, scale: 0 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 0.6, duration: 0.5, type: "spring" }}
                      className="absolute -top-8 left-1/2 -translate-x-1/2"
                    >
                      <Crown className="w-12 h-12 text-yellow-400" fill="currentColor" />
                    </motion.div>
                  </>
                )}
              </motion.div>

              {/* Award Name */}
              <motion.h2 
                className="text-4xl md:text-5xl text-orange-300 mb-16 text-center relative z-10 px-8"
                animate={isRevealed ? {
                  color: ['#fdba74', '#fbbf24', '#fdba74']
                } : {}}
                transition={{
                  duration: 2,
                  repeat: isRevealed ? Infinity : 0,
                  ease: "easeInOut"
                }}
              >
                {currentAward.name}
              </motion.h2>

              {/* Winner Reveal */}
              <div className="relative z-10 min-h-[200px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {!isRevealed ? (
                    <motion.button
                      key="unrevealed"
                      onClick={handleReveal}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ 
                        opacity: 0,
                        scale: 0.8,
                        y: -20
                      }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="flex flex-col items-center group cursor-pointer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        className="mb-8 relative"
                        animate={{
                          y: [0, -10, 0]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <div className="relative">
                          <Award className="w-32 h-32 text-orange-500 group-hover:text-orange-400 transition-colors" strokeWidth={1.5} />
                          <motion.div
                            className="absolute inset-0"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.3, 0.6, 0.3]
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          >
                            <Award className="w-32 h-32 text-orange-500 blur-lg" strokeWidth={1.5} />
                          </motion.div>
                        </div>
                      </motion.div>
                      <motion.div
                        className="px-12 py-4 bg-gradient-to-r from-orange-600 to-red-600 rounded-full shadow-2xl group-hover:shadow-orange-500/50 transition-shadow duration-300"
                        animate={{
                          boxShadow: [
                            '0 10px 40px rgba(249, 115, 22, 0.3)',
                            '0 10px 50px rgba(249, 115, 22, 0.5)',
                            '0 10px 40px rgba(249, 115, 22, 0.3)',
                          ]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <p className="text-2xl text-white">Reveal Winner</p>
                      </motion.div>
                    </motion.button>
                  ) : (
                    <motion.div
                      key="revealed"
                      initial={{ 
                        opacity: 0, 
                        scale: 0.8,
                        y: 30
                      }}
                      animate={{ 
                        opacity: 1, 
                        scale: 1,
                        y: 0,
                      }}
                      transition={{ 
                        duration: 0.8,
                        ease: "easeOut"
                      }}
                      className="flex flex-col items-center"
                    >
                      {/* Elegant radiating lines */}
                      <motion.div
                        className="absolute inset-0 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.4, 0.3] }}
                        transition={{ duration: 1 }}
                      >
                        {[...Array(12)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute top-1/2 left-1/2 w-1 origin-bottom"
                            style={{
                              height: '200px',
                              background: 'linear-gradient(to top, rgba(250, 204, 21, 0.4), transparent)',
                              transform: `rotate(${i * 30}deg)`,
                            }}
                            initial={{ scaleY: 0, opacity: 0 }}
                            animate={{ scaleY: 1, opacity: 1 }}
                            transition={{ 
                              duration: 0.6,
                              delay: i * 0.03,
                              ease: "easeOut"
                            }}
                          />
                        ))}
                      </motion.div>

                      {/* Winner badge icon */}
                      <motion.div 
                        className="mb-8 relative z-10"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{
                          scale: 1,
                          rotate: 0
                        }}
                        transition={{
                          duration: 0.8,
                          type: "spring",
                          stiffness: 150
                        }}
                      >
                        <Trophy className="w-24 h-24 text-yellow-400" strokeWidth={1.5} fill="rgba(250, 204, 21, 0.2)" />
                        <motion.div
                          className="absolute inset-0 blur-xl"
                          animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.5, 0.8, 0.5]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          <Trophy className="w-24 h-24 text-yellow-400" strokeWidth={1.5} />
                        </motion.div>
                      </motion.div>

                      {/* Winner name */}
                      <motion.div
                        className="relative z-10"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                      >
                        <motion.p 
                          className="text-7xl md:text-8xl bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-400 bg-clip-text text-transparent px-8 text-center"
                          style={{
                            fontWeight: 600,
                            letterSpacing: '-0.02em'
                          }}
                        >
                          {currentAward.winner}
                        </motion.p>
                        <motion.div
                          className="absolute inset-0 blur-3xl bg-gradient-to-r from-yellow-400 to-orange-400 opacity-40 -z-10"
                          animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.3, 0.5, 0.3]
                          }}
                          transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                      </motion.div>

                      {/* Congratulations text */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7 }}
                        className="mt-12 relative z-10 flex items-center gap-3"
                      >
                        <Sparkles className="w-6 h-6 text-yellow-400" fill="currentColor" />
                        <p className="text-2xl text-yellow-200">
                          Congratulations
                        </p>
                        <Sparkles className="w-6 h-6 text-yellow-400" fill="currentColor" />
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* All awards revealed celebration */}
      <AnimatePresence>
        {allRevealed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-8 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-7xl w-full relative"
            >
              {/* Elegant floating particles */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(30)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [0, -30, 0],
                      opacity: [0.2, 0.6, 0.2]
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                      ease: "easeInOut"
                    }}
                  >
                    <Sparkles className="w-4 h-4 text-yellow-400" fill="currentColor" />
                  </motion.div>
                ))}
              </div>

              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center mb-12"
              >
                <motion.div 
                  className="flex justify-center items-center gap-4 mb-6"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Trophy className="w-16 h-16 text-yellow-400" strokeWidth={1.5} fill="rgba(250, 204, 21, 0.2)" />
                  <Crown className="w-20 h-20 text-yellow-400" fill="currentColor" />
                  <Trophy className="w-16 h-16 text-yellow-400" strokeWidth={1.5} fill="rgba(250, 204, 21, 0.2)" />
                </motion.div>
                <h2 className="text-6xl md:text-7xl bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent mb-4">
                  All Awards Revealed
                </h2>
                <p className="text-2xl text-gray-300">
                  Celebrating Excellence at Redsun Solutions
                </p>
              </motion.div>

              {/* Awards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {awards.map((award, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    className="relative bg-gradient-to-br from-gray-900/95 to-gray-800/95 border-2 border-yellow-500/50 rounded-2xl p-6 backdrop-blur-sm hover:border-yellow-500/70 transition-all duration-300"
                  >
                    {/* Subtle glow effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 via-orange-500/5 to-red-500/5 rounded-2xl"
                      animate={{
                        opacity: [0.3, 0.5, 0.3]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.3
                      }}
                    />

                    <div className="relative z-10">
                      {/* Icon */}
                      <div className="flex justify-center mb-4">
                        <div className="text-yellow-400">
                          {getIcon(award.icon, "w-16 h-16")}
                        </div>
                      </div>

                      {/* Award Name */}
                      <h3 className="text-xl text-orange-300 mb-4 text-center min-h-[60px] flex items-center justify-center">
                        {award.name}
                      </h3>

                      {/* Winner */}
                      <div className="flex flex-col items-center">
                        <div className="mb-2">
                          <Crown className="w-8 h-8 text-yellow-400" fill="currentColor" />
                        </div>
                        <p className="text-3xl bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-400 bg-clip-text text-transparent text-center">
                          {award.winner}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Closing message */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="text-center"
              >
                <p className="text-xl text-gray-300">
                  Thank you for your outstanding contributions to Redsun Solutions
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Audio Control */}
      <AnimatePresence>
        {(isPlaying || currentAudioName) && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gray-900/95 to-gray-800/95 border border-orange-500/50 rounded-full px-6 py-3 backdrop-blur-sm z-50 flex items-center gap-4 shadow-lg shadow-orange-500/20"
          >
            <Volume2 className="w-5 h-5 text-orange-400" />
            <span className="text-orange-200 text-sm max-w-[200px] truncate">{currentAudioName}</span>
            <motion.button
              onClick={togglePlayPause}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 text-white" fill="white" />
              ) : (
                <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
              )}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
