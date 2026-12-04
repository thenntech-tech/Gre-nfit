import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-0.5",
  {
    variants: {
      variant: {
        primary: "bg-leaf text-white shadow-[0_10px_24px_-12px_rgb(0_126_53/0.7)] hover:-translate-y-0.5 hover:bg-leaf-deep hover:shadow-[0_16px_32px_-14px_rgb(0_126_53/0.75)]",
        ink: "bg-forest text-white hover:-translate-y-0.5 hover:bg-forest-soft hover:shadow-soft",
        outline: "border border-ink/20 bg-white/40 text-ink backdrop-blur-sm hover:-translate-y-0.5 hover:border-ink/40 hover:bg-white",
        onDark: "bg-white text-forest hover:-translate-y-0.5 hover:bg-kraft-wash",
        outlineOnDark: "border border-white/35 text-white hover:-translate-y-0.5 hover:border-white hover:bg-white/10",
        link: "h-auto px-0 text-leaf underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-10 px-5 text-sm",
        md: "h-12 px-6 text-[0.9375rem]",
        lg: "h-14 px-8 text-base",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { buttonVariants };
