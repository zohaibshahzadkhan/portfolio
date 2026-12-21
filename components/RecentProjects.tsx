'use client'
import { projects } from "@/data";
import React from "react";
import { PinContainer } from "./ui/PinContainer";
import { FaLocationArrow } from "react-icons/fa";

const RecentProjects = () => {
  return (
    <div className="py-20" id="projects">
      <h1 className="heading">
        What I&apos;m <span className="text-purple">building now</span>
      </h1>

      <div className="flex flex-wrap items-center justify-center p-4 gap-x-24 gap-y-8 mt-20">
        {projects.filter((item) => !item.hidden).map((item) => (
          <div
            className="sm:h[41] h-[32rem] lg:min-h-[32.5rem]  flex items-center justify-center sm:w-[570px] w-[80vw]"
            key={item.id}
            id={item.anchor}
          >
            <PinContainer
              title={`${item.title}`}
              href={item.link ?? "#projects"}
            >
              <div className="relative flex items-center justify-center sm:w-[570px] w-[80vw] sm:h[40vh] overflow-hidden h-[30vh] mb-10">
                <div
                  className="relative w-full h-full overflow-hidden lg:rounded-3xl"
                  style={{ backgroundColor: "#13162D" }}
                >
                  <img src="/bg.webp" alt="" />
                </div>
                <img
                  src={item.img}
                  alt=""
                  className="z-10 absolute bottom-0"
                />
              </div>

              {item.status && (
                <span className="inline-block mb-2 rounded-full border border-purple/40 bg-purple/10 px-3 py-0.5 text-xs font-semibold text-purple">
                  {item.status}
                </span>
              )}

              <h1 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-1">
                {item.title}
              </h1>

              <p
                className="lg:text-xl lg:font-normal font-light text-sm line-clamp-2"
                style={{
                  color: "#BEC1DD",
                  margin: "1vh 0",
                }}
              >
                {item.des}
              </p>

              {item.details && (
                <p
                  className="lg:text-base font-light text-sm line-clamp-4"
                  style={{ color: "#BEC1DD" }}
                >
                  {item.details}
                </p>
              )}

              <div className="flex items-center justify-between mt-7 mb-3">
                {item.tags ? (
                  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="text-xs border border-white/[.2] rounded-full px-2 py-0.5"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : (
                <div className="flex items-center">
                  {item.iconLists.map((icon, index) => (
                    <div
                      key={index}
                      className="border border-white/[.2] rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                      style={{
                        transform: `translateX(-${5 * index + 2}px)`,
                      }}
                    >
                      <img src={icon} alt="" className="p-2" />
                    </div>
                  ))}
                </div>
                )}

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex justify-center items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple"
                  >
                    <span className="flex lg:text-xl md:text-xs text-sm text-purple">
                      View Project on GitHub
                    </span>
                    <FaLocationArrow className="ms-3" color="#CBACF9" aria-hidden="true" />
                  </a>
                )}
              </div>
            </PinContainer>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentProjects;
