'use client';

export default function VideoPlayButton({
  href,
  onClick,
  ariaLabel = "Play project walkthrough video",
}) {
  const handleClick = () => {
    if (typeof onClick === "function") {
      onClick();
      return;
    }

    if (href && typeof window !== "undefined") {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className="absolute inset-0 flex items-center justify-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-colorOrangyRed focus-visible:ring-offset-4"
      onClick={handleClick}
    >
      <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-sm font-semibold text-colorOrangyRed shadow-lg transition-transform group-hover:scale-110 lg:h-24 lg:w-24">
        <span aria-hidden="true">Play</span>
        <span
          aria-hidden="true"
          className="absolute -z-[1] h-[115%] w-[115%] animate-[ping_1.5s_ease-in-out_infinite] rounded-full bg-white/30"
        />
      </span>
    </button>
  );
}
