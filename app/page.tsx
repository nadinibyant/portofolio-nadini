"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  Palette,
  Smartphone,
  Globe,
  Download,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import ContactForm from "@/components/contact-form"
import QAExperience from "@/components/qa-experience"
import Achievements from "@/components/achievements"

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const fadeInLeft = {
  initial: { opacity: 0, x: -60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 },
}

const fadeInRight = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 },
}

// Smooth scroll function
const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  if (element) {
    const offsetTop = element.offsetTop - 80 // Account for fixed navbar height
    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    })
  }
}

// Download CV function
const downloadCV = () => {
  // Create a dummy CV content (in real app, this would be a real PDF file)
  const cvContent = `
CURRICULUM VITAE

Nama: Creative Developer
Email: hello@portfolio.com
Telepon: +62 812 3456 7890
Lokasi: Jakarta, Indonesia

PENGALAMAN KERJA:
• Frontend Developer - Software House (2022 - Sekarang)
• Junior Web Developer - Digital Agency (2021 - 2022)
• Freelance Web Developer (2020 - 2021)

KEAHLIAN TEKNIS:
• Frontend: React, Next.js, TypeScript, Tailwind CSS
• Backend: Node.js, Python, Express, PostgreSQL
• Design: Figma, Adobe XD, Photoshop
• Tools: Git, Docker, AWS, Vercel

ACHIEVEMENTS:
• Juara 2 Startup Competition - Universitas Indonesia (2023)
• Frontend Developer Expert - Dicoding Indonesia (2023)
• Full Stack Web Development Bootcamp - Dicoding Indonesia (2022)

PENDIDIKAN:
• Sarjana Teknik Informatika (2018-2022)
  `

  const blob = new Blob([cvContent], { type: "text/plain" })
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = "CV_Creative_Developer.txt"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.URL.revokeObjectURL(url)
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="font-bold text-xl text-slate-900 cursor-pointer"
              onClick={() => scrollToSection("hero")}
            >
              Portfolio
            </motion.div>
            <div className="hidden md:flex space-x-8">
              {[
                { name: "Tentang", id: "tentang" },
                { name: "Keahlian", id: "keahlian" },
                { name: "Pengalaman", id: "pengalaman" },
                { name: "Achievements", id: "achievements" },
                { name: "Proyek", id: "proyek" },
                { name: "Kontak", id: "kontak" },
              ].map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-slate-600 hover:text-slate-900 transition-colors relative group"
                  >
                    {item.name}
                    <motion.span
                      className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"
                      whileHover={{ width: "100%" }}
                    />
                  </button>
                </motion.div>
              ))}
            </div>
            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button variant="ghost" size="sm">
                Menu
              </Button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div className="space-y-8" initial="initial" animate="animate" variants={staggerContainer}>
              <motion.div className="space-y-4" variants={fadeInLeft}>
                <motion.h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight" variants={fadeInUp}>
                  Halo, Saya
                  <motion.span
                    className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }}
                  >
                    Software Enggineer
                  </motion.span>
                </motion.h1>
                <motion.p className="text-xl text-slate-600 leading-relaxed" variants={fadeInUp}>
                  Saya menciptakan pengalaman digital yang menakjubkan melalui desain yang inovatif dan teknologi
                  terdepan. Mari wujudkan ide Anda menjadi kenyataan.
                </motion.p>
              </motion.div>
              <motion.div className="flex flex-col sm:flex-row gap-4" variants={fadeInUp}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/projects">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      Lihat Proyek Saya
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                      >
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </motion.div>
                    </Button>
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="outline" size="lg" onClick={downloadCV}>
                    <Download className="mr-2 h-4 w-4" />
                    Download CV
                  </Button>
                </motion.div>
              </motion.div>
              <motion.div className="flex space-x-6" variants={fadeInUp}>
                {[
                  { Icon: Github, href: "https://github.com", label: "GitHub" },
                  { Icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                  { Icon: Mail, href: "mailto:hello@portfolio.com", label: "Email" },
                ].map(({ Icon, href, label }, index) => (
                  <motion.div key={index} whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.9 }}>
                    <Link
                      href={href}
                      className="text-slate-400 hover:text-slate-600 transition-colors"
                      aria-label={label}
                    >
                      <Icon className="h-6 w-6" />
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative w-full h-96 lg:h-[500px]">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl transform rotate-6"
                  animate={{
                    rotate: [6, 8, 6],
                    scale: [1, 1.02, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  className="relative bg-white rounded-2xl shadow-2xl overflow-hidden"
                  whileHover={{ scale: 1.02, rotate: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src="/professional-developer-portrait.jpeg"
                    alt="Profile"
                    width={400}
                    height={500}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-4xl font-bold text-slate-900 mb-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Tentang Saya
            </motion.h2>
            <motion.p
              className="text-xl text-slate-600 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Dengan pengalaman 2 tahun di bidang pengembangan web, saya berfokus pada penciptaan solusi
              digital yang tidak hanya indah secara visual, tetapi juga fungsional dan user-friendly. 
            </motion.p>
          </motion.div>
          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial="initial"
            whileInView="animate"
            variants={staggerContainer}
            viewport={{ once: true }}
          >
            {[
              {
                icon: Code,
                title: "Frontend Development",
                color: "text-blue-600",
                description:
                  "Mengembangkan antarmuka pengguna yang responsif dan interaktif menggunakan teknologi modern seperti React, dan Vue.js.",
              },
              {
                icon: Globe,
                title: "Backend Development",
                color: "text-green-600",
                description:
                  "Mengembangkan backend API menggunakan Node.js dengan framework Express untuk mendukung frontend.",
              },
              {
                icon: Code,
                title: "FullStack Web Development",
                color: "text-purple-600",
                description:
                  "Mengembangkan aplikasi web end-to-end yang mencakup frontend dan backend, memastikan fungsionalitas, keamanan, serta pengalaman pengguna yang maksimal.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow h-full">
                  <CardHeader>
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: index * 0.2 }}
                    >
                      <item.icon className={`h-12 w-12 ${item.color} mb-4`} />
                    </motion.div>
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="keahlian" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Keahlian Teknis</h2>
            <p className="text-xl text-slate-600">
              Teknologi dan tools yang saya kuasai untuk mengembangkan solusi digital terbaik
            </p>
          </motion.div>
          <motion.div
            className="grid md:grid-cols-4 gap-8"
            initial="initial"
            whileInView="animate"
            variants={staggerContainer}
            viewport={{ once: true }}
          > 
            {[
              { title: "Frontend", skills: ["React.js", "Javascript","Tailwind CSS", "Bootstrap", "Vue.js"] },
              { title: "Backend", skills: ["Node.js", "Express", "ORM Sequelize"] },
              { title: "Design", skills: ["Figma", "Canva"] },
              { title: "Tools", skills: ["Git", "Docker", "Firebase", "Google Cloud"] },
              {
                title: "Collaboration",
                skills: ["Team Work", "Code Review", "Git Workflow", "Agile/Scrum", "Communication"],
              },
            ].map((category, categoryIndex) => (
              <motion.div key={categoryIndex} className="space-y-4" variants={fadeInUp}>
                <h3 className="text-lg font-semibold text-slate-900">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.3,
                        delay: categoryIndex * 0.1 + skillIndex * 0.05,
                      }}
                      whileHover={{ scale: 1.1 }}
                      viewport={{ once: true }}
                    >
                      <Badge variant="secondary">{skill}</Badge>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* QA Experience Section */}
      <section id="pengalaman">
        <QAExperience />
      </section>

      {/* Achievements Section */}
      <section id="achievements">
        <Achievements />
      </section>

      {/* Projects Section */}
      <section id="proyek" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Proyek Terbaru</h2>
            <p className="text-xl text-slate-600">
              Beberapa proyek yang telah saya kerjakan dengan berbagai teknologi dan industri
            </p>
          </motion.div>
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="initial"
            whileInView="animate"
            variants={staggerContainer}
            viewport={{ once: true }}
          >
            {[
              {
                image: "/modern-ecommerce-website.png",
                title: "E-commerce Platform",
                description:
                  "Platform e-commerce modern dengan fitur lengkap termasuk payment gateway, inventory management, dan analytics dashboard.",
                badges: ["Next.js", "Stripe", "PostgreSQL"],
              },
              {
                image: "/mobile-app-dashboard.png",
                title: "Mobile App Design",
                description:
                  "Desain UI/UX untuk aplikasi mobile fintech dengan fokus pada user experience dan accessibility yang optimal.",
                badges: ["Figma", "React Native", "UI/UX"],
              },
              {
                image: "/placeholder-u721m.png",
                title: "Corporate Website",
                description:
                  "Website korporat dengan CMS custom, multi-language support, dan optimasi SEO untuk meningkatkan online presence.",
                badges: ["WordPress", "PHP", "SEO"],
              },
            ].map((project, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{
                  y: -10,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all group overflow-hidden h-full">
                  <div className="relative h-48 overflow-hidden">
                    <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}>
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        width={400}
                        height={200}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {project.title}
                      <motion.div whileHover={{ scale: 1.2, rotate: 45 }} transition={{ duration: 0.2 }}>
                        <ExternalLink className="h-4 w-4 text-slate-400" />
                      </motion.div>
                    </CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.badges.map((badge, badgeIndex) => (
                        <motion.div
                          key={badgeIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: badgeIndex * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          <Badge variant="outline">{badge}</Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/projects">
                <Button variant="outline" size="lg">
                  Lihat Semua Proyek
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="kontak" className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Mari Berkolaborasi</h2>
            <p className="text-xl text-slate-600">
              Punya proyek menarik? Mari diskusikan bagaimana saya dapat membantu mewujudkan visi digital Anda.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="space-y-6">
                {[
                  { icon: Mail, title: "Email", info: "hello@portfolio.com", href: "mailto:hello@portfolio.com" },
                  { icon: Smartphone, title: "Telepon", info: "+62 812 3456 7890", href: "tel:+6281234567890" },
                  { icon: Globe, title: "Lokasi", info: "Jakarta, Indonesia", href: "#" },
                ].map((contact, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-slate-50 transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    <motion.div
                      className="flex-shrink-0"
                      animate={{
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: index * 0.3,
                      }}
                    >
                      <contact.icon className="h-8 w-8 text-blue-600" />
                    </motion.div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{contact.title}</h3>
                      <a href={contact.href} className="text-slate-600 hover:text-blue-600 transition-colors">
                        {contact.info}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="flex space-x-6 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                {[
                  { icon: Github, href: "https://github.com", label: "GitHub" },
                  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                  { icon: Mail, href: "mailto:hello@portfolio.com", label: "Email" },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    className="text-slate-400 hover:text-slate-600 transition-colors"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                    aria-label={social.label}
                  >
                    <social.icon className="h-6 w-6" />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        className="bg-slate-900 text-white py-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.div
              className="mb-4 md:mb-0"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="text-slate-400">© 2024 Portfolio. Dibuat dengan ❤️ menggunakan Next.js</p>
            </motion.div>
            <motion.div
              className="flex space-x-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {[Github, Linkedin, Mail].map((Icon, index) => (
                <motion.div key={index} whileHover={{ scale: 1.2, rotate: 360 }} transition={{ duration: 0.3 }}>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}
