import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import image from "../assets/image.png";

<motion.img
  src={image}
  alt="Your Profile"
  className="w-44 h-44 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full object-contain ring-4 ring-[#915EFF]/20 shadow-2xl hover:ring-[#915EFF]/40"
/>;


const ServiceCard = ({ index, title, icon }) => (
  <Tilt className="xs:w-[250px] w-full">
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col"
      >
        <img
          src={icon}
          alt="web-development"
          className="w-16 h-16 object-contain"
        />

        <h3 className="text-white text-[20px] font-bold text-center">
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>About Me</h2>
      </motion.div>

      <motion.div
        className="absolute top-0 right-0 mt-4 md:mt-8 z-10"
        initial={{
          opacity: 0,
          y: 50,
          scale: 0.8,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          type: "spring",
          duration: 1.2,
          bounce: 0.4,
        }}
        viewport={{ once: true }}
      >
        <motion.img
          src={image}
          alt="Your Profile"
          className="w-44 h-44 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full object-contain ring-4 ring-[#915EFF]/20 shadow-2xl hover:ring-[#915EFF]/40"
          animate={{
            y: [0, -8, 0],
            rotate: [0, 2, -2, 0],
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        I’m a Computer Science student at NIT Trichy, driven by one thing:
        turning ideas into powerful, real-world solutions using AI and
        full-stack development. From designing systems that simulate real
        interviews to building tools that convert documents into presentations
        automatically, I love creating things that actually do something
        meaningful. I enjoy working at the intersection of AI, backend systems,
        and user experience — where logic meets creativity. Whether it’s
        integrating LLMs, designing scalable APIs, or crafting smooth user
        interfaces, I focus on building systems that are smart, efficient, and
        impactful. But beyond tech, I believe in execution and leadership. From
        managing large-scale college events to contributing to social
        initiatives, I’ve learned how to take ideas from zero to reality — with
        people, not just code.
      </motion.p>

      <div className="mt-20 flex flex-wrap gap-10">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
