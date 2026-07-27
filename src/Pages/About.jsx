/*
   Copyright (C), 2024-2025, Sugar Ray
   Author: Sugar Ray
   FileName: About.jsx
   Version: 1.0.0
   Creation: 26/11/2025
   Last modification: 20/07/2026
*/

import { m, LazyMotion, domAnimation } from "framer-motion";
import SectionTitle from "../Components/SectionTitle";
import { memoji, introduction, highlights } from "../Constants/constants";
import ImageSlider from "../Components/elements/ImageSlider";

const About = () => {
  return (
    <div id="about" className="w-full flex justify-center overflow-hidden-web">
      <div className="w-full xl:w-[70%] flex flex-col pb-16">
        <div className="w-full">
          <SectionTitle title="ABOUT ME" subtitle="Introduction" />
        </div>
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 px-6 mb-8">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center text-center p-3 rounded-xl bg-primary-500/40 border border-primary-400/30"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              <span className="text-primary-200 text-lg sm:text-xl font-bold">
                {item.value}
              </span>
              <span className="text-grayscale-50 text-xs sm:text-sm mt-1">
                {item.label}
              </span>
            </div>
          ))}
        </div>
        <div className="w-full flex flex-col-reverse sm:flex-row">
          <div className="w-full md:w-[50%] md:h-full flex items-center mt-8 md:mt-0">
            <LazyMotion features={domAnimation} strict>
              <m.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{
                  duration: 0.5,
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                }}
                style={{ fontFamily: "Poppins, sans-serif" }}
                className="text-grayscale-50 p-6 text-center flex flex-col gap-5"
              >
                <span
                  className="text-primary-400"
                  style={{ fontSize: "1.2em", fontWeight: "900" }}
                >
                  {introduction.text[0]}
                </span>
                <span
                  className="text-primary-500"
                  style={{ fontSize: "0.95em", fontWeight: "500" }}
                >
                  {introduction.text[1]}
                </span>
                <span
                  className="text-primary-500"
                  style={{ fontSize: "0.95em", fontWeight: "500" }}
                >
                  {introduction.text[2]}
                </span>
                <span
                  className="text-primary-500"
                  style={{ fontSize: "0.95em", fontWeight: "500" }}
                >
                  {introduction.text[3]}
                </span>
                <span
                  className="text-primary-500"
                  style={{ fontSize: "0.95em", fontWeight: "500" }}
                >
                  {introduction.text[4]}
                </span>
                <a href="cv/Sugar_Ray_Ledesma.pdf" download>
                  <span
                    className="text-primary-600"
                    style={{ fontSize: "0.95em", fontWeight: "700" }}
                  >
                    {introduction.text[5].split("here")[0]}
                    <span style={{ textDecoration: "underline" }}>here</span>
                    {introduction.text[5].split("here")[1]}
                  </span>
                </a>
              </m.p>
            </LazyMotion>
          </div>
          <div className="w-full md:w-[50%] flex h-full items-center justify-center">
            <div className="w-[80%] lg:w-[50%] h-[300px] sm:h-[350px] flex justify-center items-center">
              <ImageSlider images={memoji.image} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
