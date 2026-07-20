/*
   Copyright (C), 2024-2025, Sugar Ray
   Author: Sugar Ray
   FileName: HeroText.jsx
   Version: 1.0.0
   Creation: 26/11/2025
   Last modification: 20/07/2026
*/

import { m, LazyMotion, domAnimation } from "framer-motion";

const HeroText = () => {
  const name = "Sugar Ray";

  return (
    <div
      className="noselect w-fit h-fit text-primary-200 absolute z-10 flex flex-col justify-center items-center rounded-[50%] px-4"
      id="repulse-div"
    >
      <LazyMotion features={domAnimation} strict>
        <m.h1
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="text-center flex justify-center items-center flex-col opacity-100 text-7xl sm:text-9xl cursor-default"
          style={{ fontFamily: "SuperMario" }}
        >
          <m.span
            initial={{ x: -100 }}
            whileInView={{ x: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            WHO'S{" "}
          </m.span>
          <m.div
            initial={{ x: 100 }}
            whileInView={{ x: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            {name.split("").map((char, index) => {
              if (char === " ") {
                return " ";
              }
              return (
                <span
                  key={index}
                  className="text-[#38378d] bounce"
                  style={{ fontSize: "1.2em" }}
                >
                  {char}
                </span>
              );
            })}
          </m.div>
        </m.h1>
        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 flex flex-col items-center gap-4 max-w-xl"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          <p className="text-center text-primary-400 text-lg sm:text-2xl font-semibold tracking-wide">
            Senior Full Stack Engineer
          </p>
          <p className="text-center text-grayscale-50 text-sm sm:text-base font-medium opacity-90">
            7+ years building scalable SaaS with React, Next.js, Node.js &amp;
            Python — open to remote opportunities.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-1">
            <a
              href="#projects"
              className="px-5 py-2.5 bg-primary-400 text-grayscale-50 rounded-xl font-semibold hover:bg-primary-700 transition-colors"
            >
              View Projects
            </a>
            <a
              href="cv/Sugar_Ray_Ledesma.pdf"
              download
              className="px-5 py-2.5 border-2 border-primary-400 text-primary-200 rounded-xl font-semibold hover:bg-primary-400 hover:text-grayscale-50 transition-colors"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 border-2 border-primary-200 text-primary-200 rounded-xl font-semibold hover:bg-primary-200 hover:text-grayscale-950 transition-colors"
            >
              Contact Me
            </a>
          </div>
        </m.div>
      </LazyMotion>
    </div>
  );
};

export default HeroText;
