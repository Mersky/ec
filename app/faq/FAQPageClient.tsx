"use client"

import { FAQSection } from "@/components/sections/faq-section"
import { motion } from "framer-motion"
import { Section } from "@/components/ui/section"

export default function FAQPageClient() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="pt-24">
      <Section padding="xl">
        <FAQSection />
      </Section>
    </motion.div>
  )
}
