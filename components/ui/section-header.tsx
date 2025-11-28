"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Dancing_Script, Oswald } from "next/font/google"

interface SectionHeaderProps {
  title: string
  subtitle?: string
  description?: string
  className?: string
  centered?: boolean
}

const oswald = Oswald({ subsets: ["latin"] })
const dancing = Dancing_Script({ subsets: ["latin"] })

export function SectionHeader({ title, subtitle, description, className, centered = true }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={cn("mb-12", centered && "text-center", className)}
    >
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`${dancing.className} sectionSubTitle text-primary mb-2 tracking-wide"`}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`${oswald.className} sectionTitle text-3xl uppercase font-bold tracking-tight sm:text-4xl md:text-5xl mb-4`}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-muted-foreground text-lg max-w-3xl mx-auto"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}
