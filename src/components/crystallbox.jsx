import { motion } from "framer-motion";
import { Sparkles, Star, Lock } from "lucide-react";

export function CrystalBall({ onShake, isShaking, fortune, isLocked, timerText }) {
  
  // LOGIC: Determine the Glow color based on history/milestones
  const getGlowColor = () => {
    if (!isLocked) return "bg-pink-300"; // Ready to shake state

    const history = JSON.parse(localStorage.getItem("fortuneHistory") || "[]");
    const today = new Date().toLocaleDateString("en-US", { 
      month: "short", day: "numeric", year: "numeric" 
    });
    const todayEntry = history.find(f => f.date === today);

    if (todayEntry?.special) {
      // Return Gold for New Year/Milestones, Red for Anniversary
      return todayEntry.theme === "anniversary" 
        ? "bg-red-500 shadow-[0_0_50px_rgba(239,68,68,0.4)]" 
        : "bg-yellow-400 shadow-[0_0_50px_rgba(250,204,21,0.4)]";
    }
    
    return "bg-purple-300"; // Default locked state
  };

  const glowClass = getGlowColor();

  return (
    <div className="relative flex flex-col items-center">
      <motion.button
        onClick={onShake}
        className={`relative cursor-pointer focus:outline-none flex flex-col items-center ${
          isLocked ? "cursor-not-allowed" : "group"
        }`}
        animate={isShaking ? { rotate: [0, -8, 8, -8, 8, 0], scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 0.5 }}
        whileHover={!isLocked ? { scale: 1.02 } : {}}
      >
        {/* Magic Glow - Now dynamic based on milestones */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full blur-3xl opacity-20 transition-all duration-1000 ${glowClass}`} />

        {/* Heart Ball Container */}
        <div className="relative w-80 h-80 flex items-center justify-center">
          <div className="absolute inset-0 heart-shape bg-gradient-to-b from-white via-pink-50/50 to-pink-100/40 shadow-xl border border-white/20">
            <div className="absolute inset-0 heart-shape bg-gradient-to-tr from-purple-100/20 via-transparent to-white/40 opacity-60" />
            <div className="absolute top-[8%] left-[22%] w-28 h-20 rounded-full bg-white/60 blur-2xl" />
          </div>

          {/* CONTENT AREA */}
          <div className="relative z-20 flex flex-col items-center justify-center w-full h-full p-12 pb-8">
            {isShaking ? (
              <Sparkles className="w-12 h-12 text-pink-300 animate-spin" />
            ) : fortune ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center"
              >
                <p className="text-center text-purple-900 font-semibold text-lg leading-tight italic px-6 drop-shadow-sm">
                  "{fortune}"
                </p>
              </motion.div>
            ) : isLocked ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center flex flex-col items-center">
                <Lock className="w-5 h-5 text-purple-400 mb-1" />
                <span className="text-[10px] text-purple-400 uppercase tracking-[0.3em] font-bold">Next Magic In</span>
                <span className="text-3xl font-mono font-bold text-purple-700 mt-1">{timerText}</span>
              </motion.div>
            ) : (
              <motion.div 
                animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }} 
                transition={{ repeat: Infinity, duration: 3 }}
                className="relative"
              >
                <Sparkles className="w-20 h-20 text-pink-300" strokeWidth={1.2} />
              </motion.div>
            )}
          </div>
        </div>

        {/* THE BASE */}
         <div className="relative mx-auto w-32 h-8 -mt-2">
          <div className={`absolute inset-0 rounded-full shadow-lg border-b-4 transition-colors duration-500 ${
            isLocked ? 'bg-gray-200 border-gray-300' : 'bg-pink-400/30 border-pink-300/50'
          } backdrop-blur-md`} />
           <div className="absolute inset-x-4 top-1 h-3 rounded-full bg-gradient-to-b from-pink-100 to-pink-200" />
        </div>
      </motion.button>

      {/* SVG Path */}
      <style>{`
        .heart-shape { clip-path: url(#softHeart); }
      `}</style>
      <svg width="0" height="0">
        <defs>
          <clipPath id="softHeart" clipPathUnits="objectBoundingBox">
            <path d="M.5 1 C.5 1 0 .8 0 .4 A.25 .25 0 0 1 .5 .3 A.25 .25 0 0 1 1 .4 C1 .8 .5 1 .5 1 Z" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}