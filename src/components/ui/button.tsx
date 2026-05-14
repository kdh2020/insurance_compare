import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-base font-bold transition duration-300 ease-out active:scale-95 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-toss-blue text-white shadow-lg shadow-blue-500/25 hover:-translate-y-0.5 hover:shadow-float",
        gradient: "bg-gradient-to-r from-toss-blue to-toss-green text-white shadow-lg shadow-blue-500/25 hover:-translate-y-0.5 hover:shadow-float",
        secondary: "bg-white text-toss-text shadow-md hover:-translate-y-0.5 hover:shadow-xl",
        ghost: "bg-transparent text-toss-sub hover:bg-blue-50 hover:text-toss-blue"
      },
      size: {
        default: "px-6 py-3",
        lg: "px-8 py-4 text-lg",
        icon: "h-14 w-14 p-0"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
