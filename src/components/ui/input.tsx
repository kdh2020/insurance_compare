import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
  return (
    <input
      className={cn(
        "min-h-14 w-full rounded-2xl border border-slate-200 bg-white px-5 text-base font-semibold text-toss-text outline-none transition placeholder:text-toss-sub focus:border-toss-blue focus:ring-4 focus:ring-blue-100",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
