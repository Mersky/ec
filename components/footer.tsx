"use client"

import Link from "next/link"
import { Instagram, Facebook, Twitter } from "lucide-react"
import { useTranslations } from "@/hooks/use-translations"
import { motion } from "framer-motion"

export function Footer() {
  const t = useTranslations()
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: <Instagram size={20} />, href: "https://instagram.com", label: "Instagram" },
    { icon: <Facebook size={20} />, href: "https://facebook.com", label: "Facebook" },
    { icon: <Twitter size={20} />, href: "https://twitter.com", label: "Twitter" },
  ]

  const quickLinks = [
    { href: "/#about", label: t("nav.about") },
    { href: "/#services", label: t("nav.services") },
    { href: "/#portfolio", label: t("nav.portfolio") },
    { href: "/faq", label: t("nav.faq") },
  ]

  const footerSections = [
    {
      title: t("footer.quickLinks"),
      content: (
        <ul className="space-y-2">
          {quickLinks.map((link, i) => (
            <li key={i}>
              <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: t("footer.hours"),
      content: (
        <ul className="space-y-2 text-muted-foreground">
          <li>{t("footer.monFri")}: 10:00 - 20:00</li>
          <li>{t("footer.saturday")}: 11:00 - 19:00</li>
          <li>{t("footer.sunday")}: 12:00 - 18:00</li>
        </ul>
      ),
    },
    {
      title: t("footer.contact"),
      content: (
        <address className="not-italic text-muted-foreground">
          <p>123 Ink Street</p>
          <p>Tattoo District, TD 12345</p>
          <p className="mt-2">info@inkmasters.com</p>
          <p>+1 (555) 123-4567</p>
        </address>
      ),
    },
  ]

  return (
    <footer className="bg-muted py-12">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-lg font-bold mb-4"
            >
              Ink Masters
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-muted-foreground mb-4"
            >
              {t("footer.tagline")}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex space-x-4"
            >
              {socialLinks.map((social, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    {social.icon}
                    <span className="sr-only">{social.label}</span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {footerSections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            >
              <h3 className="text-lg font-bold mb-4">{section.title}</h3>
              {section.content}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="container mt-8 pt-8 border-t"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              &copy; {currentYear} Ink Masters. {t("footer.rights")}
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t("footer.privacy")}
              </Link>
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t("footer.terms")}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
