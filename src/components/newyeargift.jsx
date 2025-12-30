import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Star } from "lucide-react";
import { CrystalBall } from "./crystallbox";
import { PolaroidCard } from "./polariodcard";
import { WindowPopup } from "./windowspop";
import { useDailyLock } from "./usedailylock";
import { dateMappedFortunes, randomFortunes } from "./fortune";

export default function NewYearGift() {
  const DEV_FORCE_DATE = null;
  const [currentFortune, setCurrentFortune] = useState("");
  const [isShaking, setIsShaking] = useState(false);
  const [pastFortunes, setPastFortunes] = useState([]);
  const [viewMode, setViewMode] = useState("polaroid");
  const [timeLeft, setTimeLeft] = useState("");

  const { isLocked, lockUntilTomorrow } =
    useDailyLock("last_fortune_shake");

  /* ----------------------------------
     Timer + Restore History
  ----------------------------------- */
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0);
      const diff = midnight - now;

      const h = Math.floor(diff / (1000 * 60 * 60))
        .toString()
        .padStart(2, "0");
      const m = Math.floor((diff / 1000 / 60) % 60)
        .toString()
        .padStart(2, "0");
      const s = Math.floor((diff / 1000) % 60)
        .toString()
        .padStart(2, "0");

      setTimeLeft(`${h}:${m}:${s}`);
    }, 1000);

    const savedHistory = JSON.parse(
      localStorage.getItem("fortuneHistory") || "[]"
    );
    setPastFortunes(savedHistory);

    const todayDisplay = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const todayEntry = savedHistory.find(
      (f) => f.date === todayDisplay
    );
    if (todayEntry) {
      setCurrentFortune(todayEntry.text);
    }

    return () => clearInterval(timer);
  }, [isLocked]);

  /* ----------------------------------
     Shake Handler
  ----------------------------------- */
  const handleShake = () => {
    if (isShaking || isLocked) return;

    setIsShaking(true);
    setCurrentFortune("");

    setTimeout(() => {
      const todayKey =
        DEV_FORCE_DATE ??
        new Date().toLocaleDateString("en-US", {
          month: "2-digit",
          day: "2-digit",
        }).replace(/\//g, "-");

      const displayDate = new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      const dayData = dateMappedFortunes[todayKey];

      const finalFortune =
        dayData?.text ??
        randomFortunes[Math.floor(Math.random() * randomFortunes.length)];

      const newEntry = {
        id: Date.now(),
        text: finalFortune,
        date: displayDate,
        special: dayData?.isSpecial ?? false,
        theme: dayData?.theme ?? "default",
      };

      const newHistory = [
        newEntry,
        ...pastFortunes.filter((f) => f.date !== displayDate).slice(0, 5),
      ];

      setCurrentFortune(finalFortune);
      setPastFortunes(newHistory);
      localStorage.setItem("fortuneHistory", JSON.stringify(newHistory));
      lockUntilTomorrow();
      setIsShaking(false);

      setTimeout(() => {
        document
          .querySelector("#collection")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 relative overflow-hidden">
      {/* Floating Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x: Math.random() * 1200,
              y: Math.random() * 800,
              opacity: 0.2,
            }}
            animate={{ y: [0, 800], rotate: 360 }}
            transition={{
              duration: Math.random() * 10 + 15,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Star className="w-4 h-4 text-pink-300" fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center items-center gap-3 mb-4">
            <Heart className="w-8 h-8 text-pink-400" fill="currentColor" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-pink-400 text-transparent bg-clip-text">
              New Year Fortunes
            </h1>
            <Heart className="w-8 h-8 text-pink-400" fill="currentColor" />
          </div>

          <p className="text-purple-600 text-lg">
            {!isLocked
              ? "Shake the crystal ball for your daily magic ✨"
              : "Your heart is full for today 🌙"}
          </p>

          {isLocked && (
            <div className="mt-4 inline-block bg-white/40 backdrop-blur-md px-6 py-2 rounded-full border border-pink-200 text-pink-600 font-mono text-sm">
              Next fortune in <strong>{timeLeft}</strong>
            </div>
          )}
        </motion.div>

        {/* Crystal Ball */}
        <div className="flex justify-center mb-16">
          <CrystalBall
            onShake={handleShake}
            isShaking={isShaking}
            fortune={currentFortune}
            isLocked={isLocked && !isShaking}
            timerText={timeLeft}
          />
        </div>

        {/* Collection */}
        <AnimatePresence>
          {pastFortunes.length > 0 && (
            <motion.div
              id="collection"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-20"
            >
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12">
                <h2 className="text-3xl font-bold text-purple-700">
                  Your Collection
                </h2>

                <div className="flex gap-2 bg-white/60 p-1.5 rounded-full border border-pink-200">
                  {["polaroid", "window"].map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setViewMode(mode)}
                      className={`px-6 py-2 rounded-full text-sm font-semibold capitalize transition-all ${viewMode === mode
                        ? "bg-pink-500 text-white"
                        : "text-purple-600 hover:bg-pink-50"
                        }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className={
                  viewMode === "polaroid"
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-5xl mx-auto"
                    : "grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
                }
              >
                {pastFortunes.map((f, i) =>
                  viewMode === "polaroid" ? (
                    <PolaroidCard
                      key={f.id}
                      fortune={f.text}
                      date={f.date}
                      index={i}
                      special={f.special}
                      theme={f.theme}
                    />
                  ) : (
                    <WindowPopup
                      key={f.id}
                      fortune={f.text}
                      date={f.date}
                      index={i}
                    />
                  )
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-32 text-center pb-10">
          <p className="text-pink-400 text-sm flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4" fill="currentColor" /> for you
          </p>
        </footer>
      </div>
    </div>
  );
}
