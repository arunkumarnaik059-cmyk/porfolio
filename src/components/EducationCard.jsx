import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { fadeIn, zoomIn } from "../utils/motion";

const EducationCard = ({
  index,
  name,
  school,
  board,
  year,
  score,
  stream,
  university,
  degree,
  cgpa,
  description,
}) => {
  const isGraduation = university || degree;
  const isSchool = board;

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
    hover: { y: -20, scale: 1.05, rotateX: 8 },
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    show: { scale: 1, rotate: 0 },
    hover: { scale: 1.2, rotateY: 360 },
  };

  const badgeVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    show: { scale: 1, opacity: 1 },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      whileHover="hover"
      viewport={{ once: true, amount: 0.3 }}
      className="group cursor-pointer w-full"
    >
      <Tilt
        options={{
          max: 25,
          scale: 1.08,
          speed: 600,
          glare: true,
          "max-glare": 0.3,
          "glare-position": "all",
        }}
      >
        <motion.div
          className="relative w-full p-8 bg-gradient-to-br from-[#1a1a2e] via-tertiary/80 to-[#16213e] rounded-3xl border border-[#915EFF]/50 backdrop-blur-xl shadow-2xl hover:shadow-[0_35px_60px_-15px_rgba(145,94,255,0.5)] hover:border-[#915EFF]/80 overflow-hidden"
          transition={{ duration: 0.4, type: "spring" }}
        >
          {/* Shine Sweep */}
          <motion.div
            className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.15)_50%,transparent_100%)] opacity-0 group-hover:opacity-100 -skew-y-6 transition-opacity duration-1000 -translate-x-[120%] group-hover:translate-x-[120%]"
            initial={{ translateX: "-120%" }}
            animate={{ translateX: "120%" }}
            transition={{ duration: 1.5, delay: 0.2, repeatDelay: 3 }}
          />

          {/* Floating Particles */}
          <div className="absolute top-4 right-4 w-2 h-2 bg-[#915EFF] rounded-full opacity-60 animate-pulse" />
          <div className="absolute bottom-4 left-4 w-1 h-1 bg-purple-400 rounded-full opacity-50 animate-ping delay-1000" />

          {/* Number Icon */}
          {icon && (
            <img
              src={icon}
              alt="icon"
              className="w-16 h-16 mx-auto mb-6 object-contain drop-shadow-[0_0_12px_rgba(145,94,255,0.7)] transition-transform duration-300 hover:scale-110"
            />
          )}

          {/* Title */}
          <motion.h3
            className="text-2xl md:text-3xl font-black bg-gradient-to-r from-white via-[#915EFF] to-purple-400 bg-clip-text text-transparent mb-4 text-center drop-shadow-2xl tracking-wide leading-tight"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            whileHover={{ y: -10, scale: 1.08 }}
          >
            {name}
          </motion.h3>

          {/* Info Badges */}
          <motion.div
            className="flex flex-wrap gap-3 justify-center mb-8"
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.15, delayChildren: 0.4 },
              },
            }}
          >
            {isGraduation && (
              <motion.span
                variants={badgeVariants}
                whileHover={{ scale: 1.15, rotateX: 10, y: -5 }}
                className="px-5 py-3 bg-gradient-to-br from-white/20 to-transparent backdrop-blur-sm rounded-2xl text-white font-bold text-lg shadow-2xl border border-white/30 hover:border-[#915EFF]/60 transition-all duration-400 hover:shadow-[#915EFF]/40"
              >
                {degree}
              </motion.span>
            )}
            <motion.span
              variants={badgeVariants}
              whileHover={{ scale: 1.1, x: 8, rotateY: 15 }}
              className="px-4 py-2 bg-[#915EFF]/20 text-[#915EFF] font-bold rounded-xl shadow-lg border border-[#915EFF]/40 backdrop-blur-sm text-sm hover:bg-[#915EFF]/40 transition-all duration-300"
            >
              {school || university}
            </motion.span>
            {stream && (
              <motion.span
                variants={badgeVariants}
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ type: "spring" }}
                className="px-4 py-2 bg-gradient-to-r from-yellow-500/30 to-orange-500/30 text-yellow-300 font-bold rounded-full shadow-lg border-2 border-yellow-400/50 text-sm hover:shadow-yellow-500/50"
              >
                {stream}
              </motion.span>
            )}
            <motion.span
              variants={badgeVariants}
              whileHover={{ scale: 1.05, y: -4 }}
              className="px-4 py-2 bg-white/10 rounded-xl text-[#dfd9ff] font-semibold shadow-md border border-white/20 backdrop-blur-sm text-sm hover:bg-white/20"
            >
              {board}
            </motion.span>
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-[#c0b8ff]/90 text-base leading-relaxed font-medium px-4 text-center backdrop-blur-sm"
            initial={{ height: 0, opacity: 0, scaleY: 0.8 }}
            animate={{ height: "auto", opacity: 1, scaleY: 1 }}
            transition={{ delay: 0.9, duration: 0.8, ease: "easeOut" }}
          >
            {description}
          </motion.p>
        </motion.div>
      </Tilt>
    </motion.div>
  );
};

export default EducationCard;
