import { motion } from "framer-motion"; // Changed to standard framer-motion path
import { X, Minus, Square, Star } from "lucide-react";

export function WindowPopup({ fortune, date, index }) {
  const colors = [
    { bg: "from-pink-200 to-pink-300", border: "border-pink-400", icon: "text-pink-500" },
    { bg: "from-purple-200 to-purple-300", border: "border-purple-400", icon: "text-purple-500" },
    { bg: "from-pink-100 to-purple-200", border: "border-pink-300", icon: "text-pink-400" },
  ];
  
  const color = colors[index % colors.length];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className="relative"
    >
      {/* Window frame */}
      <div className={`bg-gradient-to-br ${color.bg} rounded-lg shadow-xl border-2 ${color.border} overflow-hidden`}>
        {/* Title bar */}
        <div className={`bg-white/90 px-3 py-2 flex items-center justify-between border-b-2 ${color.border}`}>
          <div className="flex items-center gap-2">
            <Star className={`w-4 h-4 ${color.icon}`} fill="currentColor" />
            <span className="text-xs tracking-wide text-gray-700">fortune_{index + 1}.exe</span>
          </div>
          <div className="flex gap-1.5">
            <div className="w-4 h-4 bg-yellow-400 rounded-sm flex items-center justify-center">
              <Minus className="w-3 h-3 text-yellow-700" strokeWidth={3} />
            </div>
            <div className="w-4 h-4 bg-green-400 rounded-sm flex items-center justify-center">
              <Square className="w-2 h-2 text-green-700" strokeWidth={3} />
            </div>
            <div className="w-4 h-4 bg-red-400 rounded-sm flex items-center justify-center">
              <X className="w-3 h-3 text-red-700" strokeWidth={3} />
            </div>
          </div>
        </div>

        {/* Content area */}
        <div className="p-6 bg-white">
          <p className="text-center text-purple-700 text-sm leading-relaxed mb-3">
            {fortune}
          </p>
          <p className="text-center text-xs text-gray-500 tracking-wide">
            {date}
          </p>
        </div>

        {/* Holographic shimmer */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/20 to-transparent pointer-events-none opacity-50" />
      </div>
    </motion.div>
  );
}