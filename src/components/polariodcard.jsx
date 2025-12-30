import { motion } from "framer-motion";
import { Star, Sparkles, Heart } from "lucide-react";

export function PolaroidCard({ fortune, date, index, special, theme }) {
    const rotations = [2, -3, 1, -2, 3, -1];
    const rotation = rotations[index % rotations.length];

    // Determine milestone styling
    const isAnniversary = theme === "anniversary";
    const isNewYear = theme === "newyear";

    const milestoneColor = isAnniversary
        ? "text-red-500"
        : isNewYear
            ? "text-yellow-500"
            : "text-pink-400";

    const milestoneBg = isAnniversary
        ? "bg-red-50"
        : isNewYear
            ? "bg-yellow-50"
            : "bg-pink-50";

    const milestoneBorder = isAnniversary
        ? "border-red-200"
        : isNewYear
            ? "border-yellow-200"
            : "border-pink-100";


    return (
        <motion.div
            initial={{ opacity: 0, y: 20, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: rotation }}
            transition={{ delay: index * 0.1 }}
            whileHover={{
                scale: 1.05,
                rotate: 0,
                zIndex: 10,
                transition: { duration: 0.2 }
            }}
            className="relative"
            style={{ transformOrigin: 'center center' }}
        >
            {/* Special Milestone Badge */}
            {special && (
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-3 -right-3 z-20 shadow-lg rounded-full p-1.5 bg-white border border-gray-100"
                >
                    {isAnniversary && (
                        <Heart className="w-5 h-5 text-red-500" fill="currentColor" />
                    )}

                    {isNewYear && (
                        <Star className="w-5 h-5 text-yellow-500" fill="currentColor" />
                    )}
                </motion.div>
            )}

            {/* Polaroid frame */}
            <div className={`bg-white p-3 pb-12 shadow-lg hover:shadow-2xl transition-all duration-300 rounded-sm border ${special ? milestoneBorder : 'border-pink-100'
                }`}>

                {/* Photo area */}
                <div className={`aspect-square rounded-sm flex items-center justify-center p-6 relative overflow-hidden ${special ? milestoneBg : 'bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100'
                    }`}>

                    {/* Decorative icons */}
                    <Star className={`absolute top-2 right-2 w-4 h-4 opacity-50 ${special ? milestoneColor : 'text-pink-300'}`} />
                    <Sparkles className={`absolute bottom-2 left-2 w-3 h-3 opacity-50 ${special ? milestoneColor : 'text-purple-300'}`} />

                    {/* Fortune text */}
                    <p className={`text-center text-sm leading-relaxed z-10 font-medium ${special ? 'text-gray-800' : 'text-purple-700'
                        }`}>
                        {fortune}
                    </p>

                    {/* Holographic overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/30 to-transparent pointer-events-none" />
                </div>

                {/* Caption area */}
                <div className="mt-4 text-center">
                    <p className={`text-xs tracking-wide font-semibold ${special ? milestoneColor : 'text-gray-400'
                        }`}>
                        {special && isAnniversary && "❤️ Anniversary — "}
                        {special && isNewYear && "✨ New Year — "}
                        {special && !isAnniversary && !isNewYear && "✨ Milestone — "}
                        {date}
                    </p>
                </div>
            </div>

            {/* Shadow underneath */}
            <div
                className="absolute inset-0 bg-pink-200/20 rounded-sm -z-10"
                style={{
                    transform: `translateY(4px) rotate(${rotation}deg)`,
                }}
            />
        </motion.div>
    );
}