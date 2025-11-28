"use client"

import type React from "react"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { useTranslations } from "@/hooks/use-translations"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Section } from "@/components/ui/section"
import { SectionHeader } from "@/components/ui/section-header"

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const t = useTranslations()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    toast({
      title: t("contact.form.success"),
      description: new Date().toLocaleString(),
    })

    setIsSubmitting(false)
    ;(e.target as HTMLFormElement).reset()
  }

  const contactInfo = [
    {
      icon: <MapPin className="text-primary" size={24} />,
      title: "Address",
      content: "123 Ink Street, Tattoo District, TD 12345",
    },
    {
      icon: <Phone className="text-primary" size={24} />,
      title: "Phone",
      content: "+1 (555) 123-4567",
    },
    {
      icon: <Mail className="text-primary" size={24} />,
      title: "Email",
      content: "info@inkmasters.com",
    },
    {
      icon: <Clock className="text-primary" size={24} />,
      title: "Hours",
      content: ["Mon-Fri: 10:00-20:00", "Sat: 11:00-19:00", "Sun: 12:00-18:00"],
    },
  ]

  return (
    <Section id="contact" background="muted" containerSize="xl">
      <SectionHeader title={t("contact.title")} subtitle={t("contact.subtitle")} />

      <div className="grid lg:grid-cols-2 gap-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.5 }}
        >
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6 bg-background/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  {t("contact.form.name")}
                </label>
                <Input id="name" name="name" required placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  {t("contact.form.email")}
                </label>
                <Input id="email" name="email" type="email" required placeholder="john@example.com" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium">
                  {t("contact.form.phone")}
                </label>
                <Input id="phone" name="phone" placeholder="+1 (555) 123-4567" />
              </div>
              <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-medium">
                  {t("contact.form.service")}
                </label>
                <Select name="service">
                  <SelectTrigger>
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="custom">Custom Design</SelectItem>
                    <SelectItem value="coverup">Cover-Up</SelectItem>
                    <SelectItem value="touchup">Touch-Up</SelectItem>
                    <SelectItem value="consultation">Consultation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">
                {t("contact.form.message")}
              </label>
              <Textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell us about your tattoo idea..."
                required
                className="resize-none"
              />
            </div>
            <Button
              type="submit"
              className="w-full transition-all hover:shadow-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : t("contact.form.submit")}
            </Button>
          </motion.form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Get in Touch
            </h3>
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-background/80 backdrop-blur-sm hover:bg-background/90 transition-colors"
                >
                  <div className="p-3 rounded-full bg-primary/10">{item.icon}</div>
                  <div>
                    <p className="font-medium">{item.title}</p>
                    {Array.isArray(item.content) ? (
                      item.content.map((line, i) => (
                        <p key={i} className="text-muted-foreground">
                          {line}
                        </p>
                      ))
                    ) : (
                      <p className="text-muted-foreground">{item.content}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="aspect-video rounded-xl overflow-hidden shadow-lg"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890123!2d-74.0059413!3d40.7127753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjAiTiA3NMKwMDAnMjEuNCJX!5e0!3m2!1sen!2sus!4v1234567890123"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ink Masters Location"
            />
          </motion.div>
        </motion.div>
      </div>
    </Section>
  )
}
