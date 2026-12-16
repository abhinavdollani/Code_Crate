import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-sm hover:bg-navy-700 hover:shadow-md",
        whatsapp: "bg-[#128C4A] text-white shadow-sm hover:bg-[#0f7a40] hover:shadow-md",
        outline: "border border-input bg-background hover:bg-accent hover:border-sky-300",
        secondary: "bg-secondary text-secondary-foreground hover:bg-accent",
        ghost: "hover:bg-accent text-foreground",
        link: "text-sky-500 underline-offset-4 hover:underline",
      },
      size: { default: "h-10 px-4", sm: "h-9 px-3", lg: "h-12 px-6 text-base", icon: "h-10 w-10" },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

const Button = React.forwardRef(({ className, variant, size, asChild, children, ...props }, ref) => {
  const classes = cn(buttonVariants({ variant, size }), className);
  // Lets <Button asChild><a href>…</a></Button> or <Link> render with button styling.
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { ref, className: cn(classes, children.props.className) });
  }
  return <button ref={ref} className={classes} {...props}>{children}</button>;
});
Button.displayName = "Button";

export { Button, buttonVariants };
