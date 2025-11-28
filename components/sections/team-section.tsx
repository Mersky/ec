"use client"

import { useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination, Autoplay } from "swiper/modules"
import { motion } from "framer-motion"
import { Phone, Mail, Linkedin, Twitter, Instagram } from "lucide-react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

// Import Swiper styles
import "swiper/css"
import "swiper/css/pagination"
import { useTranslations } from "@/hooks/use-translations"
import { SectionHeader } from "../ui/section-header"
import { Section } from "../ui/section"

interface TeamMember {
  id: number
  name: string
  position: string
  bio: string
  phone: string
  email: string
  image: string
  socialMedia: {
    linkedin?: string
    twitter?: string
    instagram?: string
  }
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Ahmet Yılmaz",
    position: "Kurucu & CEO",
    bio: "15 yıllık deneyimi ile teknoloji sektöründe öncü projeler geliştirmiş, startup ekosisteminde aktif rol almış bir girişimci. MIT'den mezun olduktan sonra Silicon Valley'de çalışmış ve Türkiye'ye dönerek kendi şirketini kurmuştur.",
    phone: "+90 532 123 45 67",
    email: "ahmet@company.com",
    image: "/placeholder.svg?height=600&width=700",
    socialMedia: {
      linkedin: "https://linkedin.com/in/ahmetyilmaz",
      twitter: "https://twitter.com/ahmetyilmaz",
      instagram: "https://instagram.com/ahmetyilmaz",
    },
  },
  {
    id: 2,
    name: "Elif Kaya",
    position: "CTO & Kurucu Ortak",
    bio: "Yazılım geliştirme alanında 12 yıllık deneyime sahip. Google ve Microsoft'ta senior developer olarak çalıştıktan sonra, AI ve machine learning alanında uzmanlaşmış. Çok sayıda açık kaynak projeye katkıda bulunmuştur.",
    phone: "+90 533 987 65 43",
    email: "elif@company.com",
    image: "/placeholder.svg?height=600&width=700",
    socialMedia: {
      linkedin: "https://linkedin.com/in/elifkaya",
      twitter: "https://twitter.com/elifkaya",
    },
  },
  {
    id: 3,
    name: "Mehmet Demir",
    position: "Pazarlama Direktörü",
    bio: "Dijital pazarlama ve marka yönetimi alanında 10 yıllık deneyime sahip. Uluslararası markaların Türkiye operasyonlarını yönetmiş, startup'ların büyüme stratejilerini geliştirmiştir. Northwestern Kellogg MBA mezunu.",
    phone: "+90 534 456 78 90",
    email: "mehmet@company.com",
    image: "/placeholder.svg?height=600&width=700",
    socialMedia: {
      linkedin: "https://linkedin.com/in/mehmetdemir",
      instagram: "https://instagram.com/mehmetdemir",
    },
  },
]

export default function TeamSection() {
  const t = useTranslations()
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <Section id="team" background="muted" containerSize="xl">
      <div className="container mx-auto px-4">
        <SectionHeader title={t("team.title")} subtitle={t("team.subtitle")} />

        <div className="max-w-6xl mx-auto">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet !bg-muted-foreground/40",
              bulletActiveClass: "swiper-pagination-bullet-active !bg-foreground",
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
            className="team-swiper"
          >
            {teamMembers.map((member, index) => (
              <SwiperSlide key={member.id}>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="grid lg:grid-cols-2 items-center"
                >
                  {/* Sol taraf - Fotoğraf */}
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                  >
                    <div className="relative w-full max-w-2xl mx-auto">
                      <div className="aspect-[3/4] relative overflow-hidden rounded-lg border shadow-2xl dark:shadow-black/50">
                        <Image
                          src={member.image || "/placeholder.svg"}
                          alt={member.name}
                          fill
                          className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Sağ taraf - Bilgi penceresi */}
                  <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="relative"
                  >
                    <motion.div
                      initial={{ x: 30, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.6 }}
                      className="lg:-ml-16 relative z-10"
                    >
                      <Card className="shadow-xl border-2">
                        <CardContent className="p-8 lg:p-10">
                          {/* İsim ve Pozisyon */}
                          <div className="mb-6">
                            <h3 className="text-3xl font-bold text-foreground mb-2">{member.name}</h3>
                            <p className="text-xl text-muted-foreground font-semibold">{member.position}</p>
                          </div>

                          <Separator className="mb-6" />

                          {/* Hayat Hikayesi */}
                          <div className="mb-8">
                            <p className="text-muted-foreground leading-relaxed text-lg">{member.bio}</p>
                          </div>

                          <Separator className="mb-6" />

                          {/* İletişim Bilgileri */}
                          <div className="space-y-4 mb-8">
                            <div className="flex items-center space-x-3">
                              <Phone className="w-5 h-5 text-foreground" />
                              <span className="text-muted-foreground">{member.phone}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <Mail className="w-5 h-5 text-foreground" />
                              <span className="text-muted-foreground">{member.email}</span>
                            </div>
                          </div>

                          {/* Sosyal Medya */}
                          <div className="flex space-x-3">
                            {member.socialMedia.linkedin && (
                              <Button
                                variant="outline"
                                size="icon"
                                asChild
                                className="hover:bg-foreground hover:text-background transition-colors"
                              >
                                <motion.a
                                  href={member.socialMedia.linkedin}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                >
                                  <Linkedin className="w-4 h-4" />
                                </motion.a>
                              </Button>
                            )}
                            {member.socialMedia.twitter && (
                              <Button
                                variant="outline"
                                size="icon"
                                asChild
                                className="hover:bg-foreground hover:text-background transition-colors"
                              >
                                <motion.a
                                  href={member.socialMedia.twitter}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                >
                                  <Twitter className="w-4 h-4" />
                                </motion.a>
                              </Button>
                            )}
                            {member.socialMedia.instagram && (
                              <Button
                                variant="outline"
                                size="icon"
                                asChild
                                className="hover:bg-foreground hover:text-background transition-colors"
                              >
                                <motion.a
                                  href={member.socialMedia.instagram}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                >
                                  <Instagram className="w-4 h-4" />
                                </motion.a>
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .team-swiper .swiper-pagination {
          position: relative !important;
          margin-top: 3rem !important;
        }
        
        .team-swiper .swiper-pagination-bullet {
          width: 8px !important;
          height: 8px !important;
          margin: 0 6px !important;
          transition: all 0.3s ease !important;
          opacity: 0.4 !important;
        }
        
        .team-swiper .swiper-pagination-bullet-active {
          transform: scale(1.3) !important;
          opacity: 1 !important;
        }
      `}</style>
    </Section>
  )
}
