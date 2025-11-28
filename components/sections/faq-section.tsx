"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { useTranslations } from "@/hooks/use-translations"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Section } from "@/components/ui/section"
import { SectionHeader } from "@/components/ui/section-header"

export function FAQSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const t = useTranslations()

  const faqs = [
    {
      id: "pain",
      question: t("faq.questions.pain.question"),
      answer: t("faq.questions.pain.answer"),
    },
    {
      id: "prepare",
      question: t("faq.questions.prepare.question"),
      answer: t("faq.questions.prepare.answer"),
    },
    {
      id: "aftercare",
      question: t("faq.questions.aftercare.question"),
      answer: t("faq.questions.aftercare.answer"),
    },
    {
      id: "cost",
      question: t("faq.questions.cost.question"),
      answer: t("faq.questions.cost.answer"),
    },
    {
      id: "age",
      question: t("faq.questions.age.question"),
      answer: t("faq.questions.age.answer"),
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <Section containerSize="md">
      <SectionHeader title={t("faq.title")} subtitle={t("faq.subtitle")} />

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="container max-w-3xl mx-auto bg-background/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg"
      >
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <motion.div key={faq.id} variants={itemVariants} custom={index}>
              <AccordionItem value={faq.id} className="border-b border-border/50">
                <AccordionTrigger className="text-left text-lg font-medium hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </motion.div>
    </Section>
  )
}
