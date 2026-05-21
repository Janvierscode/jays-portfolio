"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export function MagneticLink({
  className,
  variant = "magnetic",
  size = "lg",
  ...props
}: ComponentProps<typeof Link> & {
  variant?: ButtonVariantProps["variant"];
  size?: ButtonVariantProps["size"];
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 16 });
  const springY = useSpring(y, { stiffness: 180, damping: 16 });

  return (
    <motion.span
      style={{ x: springX, y: springY }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.16);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.16);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="inline-flex"
    >
      <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />
    </motion.span>
  );
}
