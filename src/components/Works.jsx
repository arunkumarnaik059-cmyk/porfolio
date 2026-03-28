import React from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { education } from "../constants";
import {
  textVariant,
  fadeIn,
  slideIn,
  staggerContainer,
} from "../utils/motion";

const Works = () => {
  return (
    <>
      <motion.div
        variants={staggerContainer(0.1, 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.p
          variants={textVariant(0.1)}
          className={`${styles.sectionSubText} text-center`}
        >
          Academic Journey
        </motion.p>
        <motion.h2
          variants={textVariant(0.3)}
          className={`${styles.sectionHeadText} text-center mb-8`}
        >
          Education Timeline
        </motion.h2>
      </motion.div>

      <motion.div
        className="w-full flex flex-col items-center relative py-16"
        variants={fadeIn("", "tween", 0.2, 1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {/* Horizontal Timeline Container */}
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 relative z-10">
          {education.map((edu, index) => (
            <motion.div
              key={`education-${index}`}
              className="group cursor-pointer"
              variants={fadeIn(
                index % 2 === 0 ? "up" : "down",
                "spring",
                index * 0.2,
                0.8,
              )}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              whileHover={{ y: -20, scale: 1.05, rotateX: 5 }}
              transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
            >
              <Tilt>
                <div className="w-full p-8 bg-gradient-to-br from-[#1e1e2e] via-tertiary to-[#383E56] rounded-3xl shadow-2xl border border-[#915EFF]/40 backdrop-blur-xl hover:shadow-[0_25px_50px_-12px_rgba(145,94,255,0.6)] hover:border-[#915EFF]/70 overflow-hidden relative">
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-y-3 opacity-0 group-hover:opacity-100 transition-all duration-700 -translate-x-full group-hover:translate-x-full" />

                  {/* Icon Ring */}
                  <motion.div
                    className="w-20 h-20 mx-auto mb-8 rounded-3xl shadow-2xl relative ring-4 ring-[#915EFF]/40 z-10 overflow-hidden"
                    initial={{ scale: 0, rotate: 180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    whileHover={{ scale: 1.2, rotateY: 360 }}
                    transition={{ type: "spring", delay: 0.1, stiffness: 300 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#915EFF] via-purple-500 to-[#7c3aed] animate-pulse rounded-3xl" />
                    <img
                      src={`/assets/${edu.icon}`}
                      className="absolute inset-0 w-full h-full object-cover rounded-3xl opacity-90 shadow-inner"
                      alt={`${edu.name} icon`}
                    />
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-md rounded-3xl" />
                  </motion.div>

                  {/* Title */}
                  <motion.h3
                    className="text-2xl lg:text-3xl font-black bg-gradient-to-r from-white via-[#915EFF] to-purple-400 bg-clip-text text-transparent mb-4 text-center drop-shadow-2xl tracking-tight"
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    whileHover={{ y: -8, scale: 1.05 }}
                  >
                    {edu.name}
                  </motion.h3>

                  {/* Info Row */}
                  <div className="flex flex-wrap gap-3 justify-center mb-6">
                    <motion.span
                      className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-2xl text-white/90 font-semibold text-sm shadow-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      whileHover={{ scale: 1.1, y: -3 }}
                    >
                      {edu.school || edu.university}
                    </motion.span>
                    <motion.span
                      className="px-4 py-2 bg-gradient-to-r from-[#915EFF]/30 to-purple-500/30 text-[#915EFF] font-bold rounded-2xl shadow-lg border border-[#915EFF]/40 text-sm"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      whileHover={{ scale: 1.15, rotate: 360 }}
                    >
                      {edu.year}
                    </motion.span>

                    {edu.board && (
                      <motion.span
                        className="px-4 py-2 bg-gradient-to-r from-blue-500/30 to-blue-400/50 text-blue-300 font-bold rounded-xl shadow-lg border border-blue-400/50 text-sm hover:shadow-blue-500/50"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        whileHover={{ scale: 1.1, rotateY: 10 }}
                      >
                        {edu.board}
                      </motion.span>
                    )}
                    {edu.stream && (
                      <motion.span
                        className="px-4 py-2 bg-gradient-to-r from-green-500/30 to-emerald-400/50 text-green-300 font-bold rounded-xl shadow-lg border border-green-400/50 text-sm hover:shadow-green-500/50"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        whileHover={{ scale: 1.1, rotateY: 10 }}
                      >
                        {edu.stream}
                      </motion.span>
                    )}
                  </div>

                  {/* Description */}
                  <motion.p
                    className="text-[#dfd9ff]/90 text-sm leading-relaxed font-medium px-2 text-center"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    transition={{ delay: 0.9, duration: 0.5 }}
                  >
                    {edu.description}
                  </motion.p>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>

        {/* Background decoration */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          variants={fadeIn("up", "tween", 0.5, 1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#915EFF]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-gradient-to-r from-[#915EFF]/10 to-[#4f46e5]/10 rounded-full blur-3xl" />
        </motion.div>
      </motion.div>

      {/* Description */}
      <motion.div
        className="w-full flex justify-center mt-20"
        variants={fadeIn("", "tween", 0.4, 1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <motion.p
          className={`${styles.sectionSubText} max-w-4xl text-center leading-[30px] px-4`}
        >
          My academic journey reflects consistent excellence and passion for
          computer science, providing a strong foundation for my career as a
          full-stack and AI developer.
        </motion.p>
      </motion.div>
    </>
  );
};

export default SectionWrapper(Works, "work");
