import { motion } from "framer-motion";
import { useState, useEffect } from "react";

import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";

const Hero = () => {
  const texts = [
    "I am a AI enthusiast.",
    "I am a software developer.",
    "I am a Coder | Programmer.",
    "I am a fullstack web developer.",
  ];

  const [displayedText, setDisplayedText] = useState("");
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const currentText = texts[textIndex];
    let i = 0;

    const typeWriter = () => {
      if (i < currentText.length) {
        setDisplayedText(currentText.slice(0, i + 1));
        i++;
        setTimeout(typeWriter, 100);
      } else {
        setTimeout(() => {
          const deleteWriter = () => {
            if (i > 0) {
              setDisplayedText(currentText.slice(0, i - 1));
              i--;
              setTimeout(deleteWriter, 50);
            } else {
              setTextIndex((prev) => (prev + 1) % texts.length);
            }
          };
          deleteWriter();
        }, 2000);
      }
    };
    typeWriter();
  }, [textIndex]);
  return (
    <section className={`relative w-full h-screen mx-auto`}>
      <div
        className={`absolute inset-0 top-[120px]  max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className="text-[#915EFF]">Arun</span>
          </h1>

          <motion.p
            className={`${styles.heroSubText} mt-2 bg-gradient-to-r from-[#915EFF] via-violet-400 to-indigo-500 bg-clip-text text-transparent font-semibold`}
            animate={{ opacity: 1 }}
          >
            {displayedText}
            <span className="animate-pulse text-[#915EFF]">|</span>
          </motion.p>
        </div>
      </div>

      <ComputersCanvas />

      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
