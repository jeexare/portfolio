import { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

const textEng = [
  { content: "Developer,", className: "space-grad font-semibold font-space" },
  { content: "designer,", className: "pop-grad font-semibold font-space" },
  { content: "and", className: "" },
  { content: "curious", className: "" },
  { content: "mind", className: "" },
  { content: "exploring", className: "" },
  { content: "how", className: "" },
  { content: "technologies", className: "" },
  { content: "can", className: "" },
  { content: "feel", className: "" },
  { content: "more", className: "" },
  { content: "human.", className: "cool-grad font-semibold font-cookie text-8xl md:text-7xl" },
];

const textSpa = [
  { content: "Desarrolladora,", className: "space-grad font-semibold font-space" },
  { content: "diseñadora", className: "pop-grad font-semibold font-space" },
  { content: "y", className: "" },
  { content: "mente", className: "" },
  { content: "curiosa", className: "" },
  { content: "que", className: "" },
  { content: "explora", className: "" },
  { content: "cómo", className: "" },
  { content: "la", className: "" },
  { content: "tecnología", className: "" },
  { content: "puede", className: "" },
  { content: "sentirse", className: "" },
  { content: "más", className: "" },
  { content: "humana.", className: "cool-grad font-semibold font-cookie text-8xl md:text-7xl" },
];


export default function About() {
  const controls = useAnimation();
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) controls.start("visible");
        else controls.start("hidden");
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [controls]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 5 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div
      id="about"
      ref={ref}
      className="font-sans min-h-screen box-border p-[40px_40px_40px_40px] md:p-[150px_80px_150px_40px] flex items-center text-5xl md:text-6xl font-space break-words flex-wrap"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="about-eng"
        style={{ flexWrap: "wrap" }}
      >
        {textEng.map(({ content, className }, index) => (
          <motion.span
            key={index}
            variants={wordVariants}
            className={className}
            style={{
              whiteSpace: "nowrap",
              display: "inline-flex",
              marginRight: "0.25em",
            }}
          >
            {[...content].map((char, i) => (
              <motion.span
                key={i}
                variants={letterVariants}
                style={{ display: "inline-block" }}
              >
                {char}
              </motion.span>
            ))}
          </motion.span>
        ))}
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="about-spa"
        style={{ flexWrap: "wrap" }}
      >
        {textSpa.map(({ content, className }, index) => (
          <motion.span
            key={index}
            variants={wordVariants}
            className={className}
            style={{
              whiteSpace: "nowrap",
              display: "inline-flex",
              marginRight: "0.25em",
            }}
          >
            {[...content].map((char, i) => (
              <motion.span
                key={i}
                variants={letterVariants}
                style={{ display: "inline-block" }}
              >
                {char}
              </motion.span>
            ))}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
