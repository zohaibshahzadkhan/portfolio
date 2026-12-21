import React from "react";

type Position = "left" | "right";

interface MagicButtonProps {
  title: string;
  icon: React.ReactNode;
  position: Position;
  handleClick?: () => void;
  otherClasses?: string;
  // With href, the component renders a link (for going somewhere).
  // Without it, the component renders a button (for doing something).
  href?: string;
  download?: boolean;
  // Extra classes for the outer element (the link or button itself).
  className?: string;
}

const MagicButton = ({
  title,
  icon,
  position,
  handleClick,
  otherClasses,
  href,
  download,
  className,
}: MagicButtonProps) => {
  // Shared look and keyboard focus style. focus-visible shows the outline
  // for keyboard users only, not for mouse clicks.
  const outerClasses = `relative w-full inline-flex h-12 overflow-hidden rounded-lg p-[1px] md:w-60 md:mt-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple ${className ?? ""}`;

  const content = (
    <>
      <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
      <span
        className={`inline-flex h-full w-full gap-2 cursor-pointer items-center justify-center rounded-lg bg-slate-950 px-7 text-sm font-medium text-white backdrop-blur-3xl ${otherClasses}`}
      >
        {position === "left" && icon}
        {title}
        {position === "right" && icon}
      </span>
    </>
  );

  // One focusable element: the link itself.
  if (href) {
    return (
      <a href={href} download={download} className={outerClasses}>
        {content}
      </a>
    );
  }

  return (
    <button className={outerClasses} onClick={handleClick}>
      {content}
    </button>
  );
};

export default MagicButton;
