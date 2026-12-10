import React from "react";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import MagicButton from "./ui/MagicButton";
import { FaDownload, FaLocationArrow } from "react-icons/fa";

// Set to true to show the Download CV button again once public/Zohaib-Shahzad-CV.pdf exists.
const SHOW_DOWNLOAD_CV = false;

const Hero = () => {
  return (
    <div className="pb-20 pt-36">
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="top-10 left-full h-[80vh] w-[50vw]"
          fill="purple"
        />
        <Spotlight className="top-28 left-80 h-[80vh] w-[50vw]" fill="purple" />
      </div>

      <div className="h-screen w-full absolute top-0 left-0 dark:bg-black-100 bg-white  dark:bg-grid-white/[0.03] bg-grid-black/[0.2] flex items-center justify-center">
        <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100 bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      </div>

      <div className="flex justify-center relative my-20 z-10">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
          <TextGenerateEffect
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
            words="Senior Frontend Engineer with 5+ years in product teams, now building full-stack AI products."
          />
          <p className="text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl">
            Hi, I&apos;m Zohaib from Berlin. I&apos;m building docmind, an AI
            assistant that helps internationals understand and answer German
            official letters.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <a href="#docmind">
              <MagicButton
                title="View docmind"
                icon={<FaLocationArrow />}
                position="right"
              />
            </a>
            {SHOW_DOWNLOAD_CV && (
              <a href="/Zohaib-Shahzad-CV.pdf" download>
                <MagicButton
                  title="Download CV"
                  icon={<FaDownload />}
                  position="right"
                />
              </a>
            )}
            <a href="#contact">
              <MagicButton
                title="Contact"
                icon={<FaLocationArrow />}
                position="right"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
