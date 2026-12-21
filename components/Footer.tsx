import { FaLocationArrow } from "react-icons/fa6";

import { socialMedia } from "@/data";
import MagicButton from "./ui/MagicButton";
import CopyrightYear from "./CopyrightYear";

const Footer = () => {
  return (
    <footer className="w-ful pb-10 mb-[100px] md:mb-5"  id="contact">
      <div className="flex flex-col items-center">
        <h1 className="heading lg:max-w-[45vw]">
          Hiring for a frontend or AI product team?{" "}
          <span className="text-purple">Let&apos;s talk.</span>
        </h1>
        <a href="mailto:zohaibshahzad16@gmail.com" className="block mt-8 md:mt-0">
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>
      </div>
      <div className="flex mt-16 md:flex-row flex-col justify-between items-center">
        <p className="md:text-base text-sm mb-3 md:font-normal font-light">
          Copyright © <CopyrightYear /> Zohaib Shahzad
        </p>

        <div className="flex items-center md:gap-3 gap-6">
          {socialMedia.map((info) => (
            <div
              key={info.id}
              className="w-10 h-10 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300"
            >
              <a
                href={info.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={info.img} alt={`${info.name} profile`} width={20} height={20} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
