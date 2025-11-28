"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { useTranslations } from "@/hooks/use-translations"
import { Brush, Eraser, Paintbrush, CircleDashed, Palette, Anchor } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Section } from "@/components/ui/section"
import { SectionHeader } from "@/components/ui/section-header"

export function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const t = useTranslations()

  const services = [
    {
      icon: <Brush size={28} />,
      title: t("services.custom.title"),
      description: t("services.custom.description"),
      gradient: "from-purple-500 to-pink-500",
      delay: 0,
    },
    {
      icon: <Eraser size={28} />,
      title: t("services.coverup.title"),
      description: t("services.coverup.description"),
      gradient: "from-blue-500 to-cyan-500",
      delay: 0.1,
    },
    {
      icon: <Paintbrush size={28} />,
      title: t("services.touchup.title"),
      description: t("services.touchup.description"),
      gradient: "from-green-500 to-emerald-500",
      delay: 0.2,
    },
    {
      icon: <CircleDashed size={28} />,
      title: t("services.blackwork.title"),
      description: t("services.blackwork.description"),
      gradient: "from-gray-600 to-gray-800",
      delay: 0.3,
    },
    {
      icon: <Palette size={28} />,
      title: t("services.colorwork.title"),
      description: t("services.colorwork.description"),
      gradient: "from-orange-500 to-red-500",
      delay: 0.4,
    },
    {
      icon: <Anchor size={28} />,
      title: t("services.traditional.title"),
      description: t("services.traditional.description"),
      gradient: "from-indigo-500 to-purple-500",
      delay: 0.5,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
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
  // Icon hover dönüşlerini kontrol etmek için state
const [rotateKeys, setRotateKeys] = useState(() => services.map(() => 0))

function handleHoverStart(index: number) {
  setRotateKeys((keys) =>
    keys.map((key, i) => (i === index ? key + 1 : key))
  )
}
  return (
    <Section id="services" containerSize="xl">
      <SectionHeader title={t("services.title")} subtitle={t("services.subtitle")} />

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {services.map((service, index) => (
          <motion.div key={index} variants={itemVariants}>
            <motion.div
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                z: 50,
              }}
              onHoverStart={() => handleHoverStart(index)}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <Card className="h-full group relative overflow-hidden border-0 bg-gradient-to-br from-background to-muted/50 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all">
                {/* Animated background gradient */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}
                  initial={false}
                />

                {/* Floating particles */}
                <div className="absolute inset-0 overflow-hidden">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-primary/20 rounded-full"
                      animate={{
                        x: [0, Math.random() * 100 - 50],
                        y: [0, Math.random() * 100 - 50],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: Math.random() * 3 + 2,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: Math.random() * 2,
                      }}
                    />
                  ))}
                </div>

                <CardHeader className="relative z-10">
                  <motion.div
                   key={rotateKeys[index]} // key değiştiğinde animasyon başlar
                   animate={{ rotate: 360, scale: 1.1 }}
                   initial={{ rotate: 0, scale: 1 }}
                   transition={{ duration: 0.6, ease: "easeInOut" }}
                   className={`mb-4 p-4 w-fit rounded-2xl bg-gradient-to-br ${service.gradient} text-white shadow-lg`}
                   >
                    {service.icon}
                  </motion.div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                </CardContent>

                {/* Hover effect border */}
                <motion.div
                  className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/20 rounded-lg transition-all"
                  whileHover={{ borderColor: "rgba(var(--primary), 0.3)" }}
                />
              </Card>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
