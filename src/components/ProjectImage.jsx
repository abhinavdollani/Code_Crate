import { useState } from "react";
import { categoryIcon } from "@/lib/projects";
import { cn } from "@/lib/utils";

// Shows your image. If the file is missing, shows a clean navy placeholder
// so the site never looks broken while you are still adding screenshots.
export default function ProjectImage({ src, title, category, className }) {
  const [failed, setFailed] = useState(!src);
  const Icon = categoryIcon(category);

  if (failed) {
    return (
      <div
        className={cn(
          "relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-sky-500 p-6 text-center text-white",
          className
        )}
        role="img"
        aria-label={title}
      >
        <div className="absolute inset-0 bg-grid opacity-20" />
        <Icon className="relative size-8 text-sky-200" />
        <span className="relative line-clamp-2 font-display text-sm font-semibold">{title}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={title}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
