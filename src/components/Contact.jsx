import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";

import { SectionWrapper } from "../hoc";
import { slideIn, staggerContainer, zoomIn } from "../utils/motion";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const validateForm = () => {
    if (!form.name.trim()) return "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      return "Valid email is required";
    if (!form.message.trim()) return "Message is required";
    // Subject optional
    return null;
  };

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;
    setForm({
      ...form,
      [name]: value,
    });
    // Clear error on input
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Kartikeya",
          from_email: form.email,
          to_email: "kartikeya.chintala@gmail.com",
          subject: form.subject,
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
      )
      .then(
        () => {
          setLoading(false);
          setSuccess(true);
          setForm({
            name: "",
            email: "",
            subject: "",
            message: "",
          });
          formRef.current?.reset();
        },
        (err) => {
          setLoading(false);
          setError("Something went wrong. Please try again.");
          console.error(err);
        },
      );
  };

  return (
    <div
      className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] bg-black-100 p-8 rounded-2xl"
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-12 flex flex-col gap-8"
        >
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your good name?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email address?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Subject</span>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject (optional)"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Message</span>
            <textarea
              rows={7}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What do you want to say?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300">
            ❌ {error}
          </div>
        )}
        {success && (
          <div className="mt-4 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-300">
            ✅ Message sent successfully! I'll get back to you soon.
          </div>
        )}
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px] flex flex-col justify-center items-center p-8 bg-gradient-to-b from-black/50 to-black/80 backdrop-blur-md rounded-2xl border border-white/20"
      >
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 50 },
            show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
          }}
          className="w-full max-w-md"
        >
          <h4
            className={`${styles.sectionHeadText} mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-[#915EFF] to-[#56ccf2]`}
          >
            Let's Connect!
          </h4>

          <motion.div
            variants={staggerContainer(0.3, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.2 }}
            className="space-y-6"
          >
            {[
              {
                icon: "📧",
                label: "Email",
                value: "arunkumarnaik059@gmail.com",
                href: "mailto:arunkumarnaik059@gmail.com",
              },
              {
                icon: "📱",
                label: "Mobile",
                value: "+91 7569755090",
                href: "tel:+917569755090",
              },
              {
                icon: "📸",
                label: "Instagram",
                value: "@arunportfolio",
                href: "https://www.instagram.com/_arun_ak.01/",
              },
              {
                icon: "💼",
                label: "LinkedIn",
                value: "Arun Dev",
                href: "https://linkedin.com/in/arun-dev",
              },
            ].map(({ icon, label, value, href }, index) => (
              <motion.a
                key={label}
                variants={zoomIn(0.2 * index, 0.5)}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center space-x-4 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:rotate-[2deg] shadow-xl hover:shadow-2xl hover:shadow-[#915EFF]/25"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="text-2xl p-3 bg-gradient-to-r from-[#915EFF] to-[#56ccf2] rounded-xl shadow-lg group-hover:shadow-[#915EFF]/50"
                >
                  {icon}
                </motion.div>
                <div>
                  <p className="text-white/80 font-medium text-sm uppercase tracking-wider">
                    {label}
                  </p>
                  <p className="text-white font-semibold text-lg group-hover:text-[#915EFF]">
                    {value}
                  </p>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
