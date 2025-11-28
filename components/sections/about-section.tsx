"use client"

import { useRef, useState } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useTranslations } from "@/hooks/use-translations"
import { Palette, Shield, Sparkles } from "lucide-react"
import Image from "next/image"
import { Section } from "@/components/ui/section"
import { SectionHeader } from "@/components/ui/section-header"
import InstagramFeed from "../instagram-feed"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const t = useTranslations()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -15 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  }

  const values = [
    {
      icon: <Sparkles size={28} />,
      title: t("about.values.creativity.title"),
      description: t("about.values.creativity.description"),
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Palette size={28} />,
      title: t("about.values.quality.title"),
      description: t("about.values.quality.description"),
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Shield size={28} />,
      title: t("about.values.safety.title"),
      description: t("about.values.safety.description"),
      color: "from-green-500 to-emerald-500",
    },
  ]

  // Icon hover dönüşlerini kontrol etmek için state
  const [rotateKeys, setRotateKeys] = useState(() => values.map(() => 0))

  function handleHoverStart(index: number) {
    setRotateKeys((keys) =>
      keys.map((key, i) => (i === index ? key + 1 : key))
    )
  }

  return (
    <Section id="about" background="muted" containerSize="xl">
      <SectionHeader title={t("about.title")} subtitle={t("about.subtitle")} />

      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-8"
        >
          {/* Paragraf + Başlık birlikte hareket ediyor */}
          <motion.div style={{ opacity, y }}>
            <motion.p className="text-lg leading-relaxed text-muted-foreground mb-8">
              {t("about.description")}
            </motion.p>

            <h3 className="text-2xl font-bold mb-8 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              {t("about.values.title")}
            </h3>
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="space-y-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 10 }}
                  onHoverStart={() => handleHoverStart(index)}
                  className="group flex gap-6 p-6 rounded-2xl bg-background/50 backdrop-blur-sm border border-border/50 hover:border-primary/20 transition-all"
                >
                  <div className="flex-shrink-0">
                    <motion.div
                      key={rotateKeys[index]} // key değiştiğinde animasyon başlar
                      animate={{ rotate: 360 }}
                      initial={{ rotate: 0 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                      className={`p-4 rounded-2xl bg-gradient-to-br ${value.color} text-white shadow-lg`}
                    >
                      {value.icon}
                    </motion.div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-semibold group-hover:text-primary transition-colors">
                      {value.title}
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Sağdaki görsel */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          <motion.div
            style={{ y: useTransform(scrollYProgress, [0, 1], [0, -50]) }}
            className="relative h-[800px] rounded-3xl overflow-hidden shadow-2xl filter grayscale"
          >
            <InstagramFeed id="286170" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </motion.div>

          {/* Yüzen dekoratif daireler */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-primary to-primary/60 rounded-full opacity-20"
          />
          <motion.div
            animate={{
              y: [0, 15, 0],
              rotate: [0, -3, 0],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-secondary to-secondary/60 rounded-full opacity-30"
          />
        </motion.div>
      </div>
    </Section>
  )
}
