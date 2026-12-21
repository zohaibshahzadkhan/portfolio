import { cn } from "@/lib/utils";

// The fade-in runs in CSS (see tailwind.config.ts), so the words animate
// without waiting for JavaScript to download and run.
export const TextGenerateEffect = ({
  words,
  className,
  filter = true,
  duration = 0.5,
}: {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
}) => {
  const wordsArray = words.split(" ");

  return (
    <div className={cn("font-bold", className)}>
      <div className="my-4">
        <div className=" dark:text-white text-black  leading-snug tracking-wide">
          <div>
            {wordsArray.map((word, idx) => {
              return (
                <span
                  key={word + idx}
                  className={`${
                    idx > 3 ? "text-purple" : "dark:text-white text-black"
                  } ${filter ? "animate-word-fade-blur" : "animate-word-fade"}`}
                  style={{
                    // Each word starts a little after the one before it.
                    animationDelay: `${idx * 0.02}s`,
                    animationDuration: `${duration}s`,
                  }}
                >
                  {word}{" "}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
