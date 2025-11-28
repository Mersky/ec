"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules"
import { Button } from "@/components/ui/button"
import { useTranslations } from "@/hooks/use-translations"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/effect-fade"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { Oswald } from "next/font/google"


const oswald = Oswald({ subsets: ["latin"] })

export function HeroSection() {
  const t = useTranslations()
  const [mounted, setMounted] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const slides = [
    {
      title: t("hero.slide1.title"),
      description: t("hero.slide1.description"),
      button: t("hero.slide1.button"),
      link: "/#contact",
      background: "/placeholder.svg?height=1080&width=1920",
    },
    {
      title: t("hero.slide2.title"),
      description: t("hero.slide2.description"),
      button: t("hero.slide2.button"),
      link: "/#portfolio",
      background: "/placeholder.svg?height=1080&width=1920",
    },
    {
      title: t("hero.slide3.title"),
      description: t("hero.slide3.description"),
      button: t("hero.slide3.button"),
      link: "/#about",
      background: "/placeholder.svg?height=1080&width=1920",
    },
  ]

  const textVariants = {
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
    exit: {
      opacity: 0,
      y: -50,
      scale: 1.1,
      transition: {
        duration: 0.5,
      },
    },
  }

  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.4,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
      },
    },
    tap: {
      scale: 0.95,
    },
  }

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
        }}
        loop
        onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative h-full w-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url('${slide.background}')` }}
            >
              {/* Animated overlay */}
              <motion.div
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 2 }}
                className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"
              />

              {/* Floating particles effect */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white/20 rounded-full"
                    initial={{
                      x: Math.random() * window.innerWidth,
                      y: window.innerHeight + 10,
                    }}
                    animate={{
                      y: -10,
                      x: Math.random() * window.innerWidth,
                    }}
                    transition={{
                      duration: Math.random() * 10 + 10,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }}
                  />
                ))}
              </div>

              <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    variants={textVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="max-w-4xl"
                  >
                    <motion.h1
                      className={`heroTitle uppercase mb-6 ${oswald.className} text-4xl font-bold tracking-tight sm:text-5xl md:text-7xl lg:text-8xl`}
                      style={{
                        background: "linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {slide.title}
                    </motion.h1>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="mb-8 text-lg md:text-xl lg:text-2xl text-gray-200"
                    >
                      {slide.description}
                    </motion.p>
                    <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                      <Button size="lg" className="text-lg px-8 py-4 rounded-full" asChild>
                        <Link href={slide.link}>{slide.button}</Link>
                      </Button>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Scroll indicator */}
      <div className="absolute bottom-20 w-full flex justify-center z-20">
  <motion.div
    animate={{ y: [0, 10, 0] }}
    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
    className="flex flex-col items-center text-white/80 text-center"
  >
    <span className="text-sm mb-2">Scroll Down</span>
    <ChevronDown size={24} />
  </motion.div>
</div>

    </section>
  )
}
