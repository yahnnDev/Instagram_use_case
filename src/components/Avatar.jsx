const sizes = {
  sm: "h-6 w-6",
  md: "h-8 w-8",
  lg: "h-14 w-14",
};

const rings = {
  none: "",
  story:
    "bg-gradient-to-tr from-yellow-400 via-pink-500 to-fuchsia-600 p-[2px]",
  seen: "border-2 border-zinc-200 p-0.5",
};

export default function Avatar({
  src,
  alt,
  size = "md",
  ring = "none",
  className = "",
}) {
  const ringContent = ring === "story" ? "bg-white p-[2px]" : "";
  const imageScale = ring === "seen" ? "scale-110" : "";

  return (
    <div
      className={`shrink-0 rounded-full ${sizes[size]} ${rings[ring]} ${className}`}
    >
      <div
        className={`h-full w-full overflow-hidden rounded-full ${ringContent}`}
      >
        <img
          src={src}
          alt={alt}
          className={`h-full w-full rounded-full object-cover ${imageScale}`}
        />
      </div>
    </div>
  );
}
