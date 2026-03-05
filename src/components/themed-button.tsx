"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { useAppStore } from "@/lib/stores/app-store";
import { themes } from "@/lib/themes";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "shadow hover:opacity-90",
        accent: "bg-accent text-neutral-50 shadow-sm hover:bg-accent/90",
        danger: "bg-danger text-neutral-50 shadow-sm hover:bg-danger/90",
        success: "bg-success text-neutral-50 shadow-sm hover:bg-success/90",
        warning: "bg-warning text-neutral-50 shadow-sm hover:bg-warning/90",
        info: "bg-info text-neutral-50 shadow-sm hover:bg-info/90",
        outline:
          "border border-primary bg-background shadow-sm hover:bg-accent hover:text-neutral-50",
        secondary:
          "bg-secondary text-neutral-50 shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-neutral-50 text-neutral-800",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-8 px-3 py-2",
        sm: "h-7 rounded-md px-2 text-xs",
        lg: "h-9 rounded-md px-8",
        icon: "h-8 w-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ThemedButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const ThemedButton = React.forwardRef<HTMLButtonElement, ThemedButtonProps>(
  ({ className, variant, size, asChild = false, style, ...props }, ref) => {
    const themeId = useAppStore((state) => state.theme);
    const theme = themes[themeId];

    const dynamicStyles: React.CSSProperties = {
      ...style,
    };

    // Apply theme colors for the default variant
    if (!variant || variant === "default") {
      dynamicStyles.backgroundColor = theme.colors.primary;
      dynamicStyles.color = theme.colors.neutral[50];
    }

    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        style={dynamicStyles}
        {...props}
      />
    );
  },
);
ThemedButton.displayName = "ThemedButton";

export { ThemedButton, buttonVariants };
