import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-[130px] w-full rounded-lg border border-input bg-background px-3.5 py-3 text-sm placeholder:text-muted-foreground transition-colors focus-visible:border-sky-400",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
export { Textarea };
