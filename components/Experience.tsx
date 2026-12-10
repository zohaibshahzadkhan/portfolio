import React from "react";

import { workExperience, type WorkExperience } from "@/data";
import { Button } from "./ui/MovingBorder";

const MetaLine = ({ items }: { items: (string | undefined)[] }) => {
  const visible = items.filter(Boolean);
  if (visible.length === 0) return null;

  return (
    <p className="text-start text-sm text-neutral-400 mt-2">
      {visible.join(" · ")}
    </p>
  );
};

const TagList = ({ label, items }: { label: string; items: string[] }) => (
  <div className="mt-4">
    <p className="text-start text-sm font-semibold">{label}</p>
    <ul className="flex flex-wrap gap-2 mt-2" aria-label={label}>
      {items.map((item) => (
        <li
          key={item}
          className="text-xs border border-slate-700 rounded-full px-2 py-0.5"
        >
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const ExperienceCard = ({ card }: { card: WorkExperience }) => (
  <div className="flex lg:flex-row flex-col lg:items-center p-3 py-6 md:p-5 lg:p-10 gap-2">
    <img src={card.thumbnail} alt="" className="lg:w-32 md:w-20 w-16" />
    <div className="lg:ms-5">
      {card.isCareerBreak && (
        <p className="text-start text-xs uppercase tracking-wider text-purple mb-1">
          Career break
        </p>
      )}
      <h1 className="text-start text-xl md:text-2xl font-bold">{card.title}</h1>
      {card.company && (
        <p className="text-start text-white-100 mt-1 font-semibold">
          {card.company}
        </p>
      )}
      <MetaLine
        items={[
          card.employment,
          card.dates,
          card.duration,
          card.location,
          card.workplace,
        ]}
      />
      {card.timeline && (
        <ol className="mt-5 border-l border-slate-700 pl-4 space-y-5">
          {card.timeline.map((role) => (
            <li key={role.title + role.dates}>
              <h2 className="text-start text-base md:text-lg font-bold">
                {role.title}
              </h2>
              <MetaLine items={[role.dates, role.duration]} />
              {role.desc && (
                <p className="text-start text-white-100 mt-2">{role.desc}</p>
              )}
            </li>
          ))}
        </ol>
      )}
      {card.desc && (
        <p className="text-start text-white-100 mt-3">{card.desc}</p>
      )}
      {card.qualification && (
        <p className="text-start text-white-100 mt-3">
          <span className="font-semibold">Qualification: </span>
          {card.qualification}
        </p>
      )}
      {card.skills && <TagList label="Skills" items={card.skills} />}
      {card.technologies && (
        <TagList label="Technologies" items={card.technologies} />
      )}
      {card.project && (
        <div className="mt-5 border-t border-slate-800 pt-4">
          <h2 className="text-start text-base font-semibold text-purple">
            Independent Project – {card.project.name}
          </h2>
          <p className="text-start text-white-100 mt-2">{card.project.desc}</p>
        </div>
      )}
    </div>
  </div>
);

const Experience = () => {
  return (
    <div className="pb-20 w-full">
      <h1 className="heading">
        My <span className="text-purple">work experience</span>
      </h1>

      <div className="w-full mt-12 grid lg:grid-cols-4 grid-cols-1 gap-10">
        {workExperience.map((card) => (
          <Button
            key={card.id}
            duration={Math.floor(Math.random() * 10000) + 10000}
            borderRadius="1.75rem"
            style={{
              background: "rgb(4,7,29)",
              backgroundColor:
                "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
              borderRadius: `calc(1.75rem* 0.96)`,
            }}
            className="flex-1 text-black dark:text-white border-neutral-200 dark:border-slate-800"
          >
            <ExperienceCard card={card} />
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Experience;
