import { cn } from "@/lib/utils"
import type React from "react"

interface SectionProps {
  children: React.ReactNode
  className?: string
  containerClassName?: string
  containerSize?: "sm" | "md" | "lg" | "xl" | "2xl" | "full"
  background?: "default" | "muted" | "accent"
  padding?: "sm" | "md" | "lg" | "xl"
  id?: string
}

const backgroundVariants = {
  default: "",
  muted: "bg-muted/30",
  accent: "bg-accent/5",
}

const paddingVariants = {
  sm: "py-12",
  md: "py-16",
  lg: "py-24",
  xl: "py-32",
}

const containerSizes = {
  sm: "max-w-screen-sm",
  md: "max-w-screen-md",
  lg: "max-w-screen-lg",
  xl: "max-w-screen-xl",
  "2xl": "max-w-screen-2xl",
  full: "max-w-full",
}

export function Section({
  children,
  className,
  containerClassName,
  containerSize = "lg",
  background = "default",
  padding = "lg",
  id,
}: SectionProps) {
  return (
    <section id={id} className={cn(backgroundVariants[background], paddingVariants[padding], className)}>
      <div className={cn("container", containerSize !== "full" && containerSizes[containerSize], containerClassName)}>
        {children}
      </div>
    </section>
  )
}
