"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ExternalLink, Github, Calendar, Users, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

const projects = [
  {
    id: 1,
    title: "E-commerce Platform",
    description:
      "Platform e-commerce modern dengan fitur lengkap termasuk payment gateway, inventory management, dan analytics dashboard yang komprehensif.",
    longDescription:
      "Sebuah platform e-commerce full-stack yang dibangun dengan teknologi modern. Fitur utama meliputi sistem pembayaran terintegrasi dengan Stripe, manajemen inventori real-time, dashboard analytics dengan visualisasi data, sistem review dan rating, serta admin panel yang powerful.",
    image: "/modern-ecommerce-website.png",
    badges: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Tailwind CSS"],
    category: "Web Development",
    year: "2024",
    duration: "3 bulan",
    team: "4 orang",
    status: "Completed",
    features: [
      "Payment Gateway Integration",
      "Real-time Inventory Management",
      "Advanced Analytics Dashboard",
      "Multi-vendor Support",
      "Mobile Responsive Design",
    ],
    demoUrl: "https://demo-ecommerce.com",
    githubUrl: "https://github.com/username/ecommerce",
    rating: 4.9,
  },
  {
    id: 2,
    title: "Mobile Banking App",
    description:
      "Aplikasi mobile banking dengan fokus pada user experience dan keamanan tingkat enterprise dengan fitur biometric authentication.",
    longDescription:
      "Aplikasi mobile banking yang dirancang dengan standar keamanan tinggi dan UX yang intuitif. Menggunakan biometric authentication, end-to-end encryption, dan real-time transaction monitoring untuk memberikan pengalaman banking yang aman dan nyaman.",
    image: "/mobile-app-dashboard.png",
    badges: ["React Native", "Node.js", "MongoDB", "Firebase", "Biometric Auth"],
    category: "Mobile Development",
    year: "2024",
    duration: "4 bulan",
    team: "6 orang",
    status: "In Development",
    features: [
      "Biometric Authentication",
      "Real-time Transactions",
      "QR Code Payments",
      "Investment Portfolio",
      "24/7 Customer Support Chat",
    ],
    demoUrl: "https://demo-banking.com",
    githubUrl: "https://github.com/username/banking-app",
    rating: 4.8,
  },
  {
    id: 3,
    title: "Corporate Website",
    description:
      "Website korporat dengan CMS custom, multi-language support, dan optimasi SEO untuk meningkatkan online presence perusahaan.",
    longDescription:
      "Website korporat yang dibangun dengan fokus pada performa dan SEO. Dilengkapi dengan CMS custom untuk memudahkan pengelolaan konten, dukungan multi-bahasa, dan optimasi SEO yang comprehensive untuk meningkatkan visibility di search engine.",
    image: "/placeholder-u721m.png",
    badges: ["WordPress", "PHP", "MySQL", "SEO", "Multi-language"],
    category: "Web Development",
    year: "2023",
    duration: "2 bulan",
    team: "3 orang",
    status: "Completed",
    features: [
      "Custom CMS",
      "Multi-language Support",
      "SEO Optimization",
      "Performance Optimization",
      "Analytics Integration",
    ],
    demoUrl: "https://demo-corporate.com",
    githubUrl: "https://github.com/username/corporate-site",
    rating: 4.7,
  },
  {
    id: 4,
    title: "Learning Management System",
    description:
      "Platform pembelajaran online dengan fitur video streaming, quiz interaktif, dan sistem sertifikasi untuk institusi pendidikan.",
    longDescription:
      "LMS komprehensif yang dirancang untuk institusi pendidikan modern. Dilengkapi dengan video streaming berkualitas tinggi, sistem quiz interaktif, tracking progress siswa, dan sistem sertifikasi otomatis.",
    image: "/lms-dashboard.png",
    badges: ["Vue.js", "Laravel", "MySQL", "Video Streaming", "Certification"],
    category: "Web Development",
    year: "2023",
    duration: "5 bulan",
    team: "5 orang",
    status: "Completed",
    features: [
      "Video Streaming",
      "Interactive Quizzes",
      "Progress Tracking",
      "Automated Certification",
      "Discussion Forums",
    ],
    demoUrl: "https://demo-lms.com",
    githubUrl: "https://github.com/username/lms",
    rating: 4.6,
  },
  {
    id: 5,
    title: "Real Estate Platform",
    description:
      "Platform properti dengan fitur pencarian advanced, virtual tour 360°, dan sistem booking viewing untuk agen real estate.",
    longDescription:
      "Platform real estate modern yang memungkinkan pencarian properti dengan filter advanced, virtual tour 360° untuk pengalaman viewing yang immersive, dan sistem booking yang terintegrasi dengan kalender agen.",
    image: "/real-estate-platform.png",
    badges: ["React", "Node.js", "PostgreSQL", "360° Tour", "Maps API"],
    category: "Web Development",
    year: "2023",
    duration: "4 bulan",
    team: "4 orang",
    status: "Completed",
    features: [
      "Advanced Search Filters",
      "360° Virtual Tours",
      "Booking System",
      "Maps Integration",
      "Agent Dashboard",
    ],
    demoUrl: "https://demo-realestate.com",
    githubUrl: "https://github.com/username/realestate",
    rating: 4.8,
  },
  {
    id: 6,
    title: "Healthcare Management",
    description:
      "Sistem manajemen rumah sakit dengan fitur appointment scheduling, medical records, dan telemedicine integration.",
    longDescription:
      "Sistem manajemen healthcare yang komprehensif untuk rumah sakit dan klinik. Mencakup penjadwalan appointment, pengelolaan rekam medis digital, integrasi telemedicine, dan sistem billing yang terintegrasi.",
    image: "/placeholder-4c9nm.png",
    badges: ["Angular", "Spring Boot", "PostgreSQL", "Telemedicine", "HIPAA"],
    category: "Web Development",
    year: "2024",
    duration: "6 bulan",
    team: "8 orang",
    status: "In Development",
    features: [
      "Appointment Scheduling",
      "Digital Medical Records",
      "Telemedicine Integration",
      "Billing System",
      "HIPAA Compliance",
    ],
    demoUrl: "https://demo-healthcare.com",
    githubUrl: "https://github.com/username/healthcare",
    rating: 4.9,
  },
]

const categories = ["All", "Web Development", "Mobile Development", "UI/UX Design"]

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Header */}
      <motion.div
        className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <motion.div
                className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Kembali ke Beranda</span>
              </motion.div>
            </Link>
            <div className="font-bold text-xl text-slate-900">Semua Proyek</div>
          </div>
        </div>
      </motion.div>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h1
            className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Portfolio
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
              Proyek Saya
            </span>
          </motion.h1>
          <motion.p
            className="text-xl text-slate-600 max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Koleksi lengkap proyek yang telah saya kerjakan, mulai dari web development, mobile apps, hingga UI/UX
            design. Setiap proyek mencerminkan dedikasi terhadap kualitas dan inovasi.
          </motion.p>

          {/* Stats */}
          <motion.div
            className="grid md:grid-cols-4 gap-8 mb-16"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            {[
              { number: "20+", label: "Proyek Selesai" },
              { number: "15+", label: "Klien Puas" },
              { number: "3+", label: "Tahun Pengalaman" },
              { number: "4.8", label: "Rating Rata-rata" },
            ].map((stat, index) => (
              <motion.div key={index} className="text-center" variants={fadeInUp}>
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-slate-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={fadeInUp}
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
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-white/90">
                        {project.category}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <motion.a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/90 p-2 rounded-full hover:bg-white transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <ExternalLink className="h-4 w-4 text-slate-600" />
                      </motion.a>
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/90 p-2 rounded-full hover:bg-white transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Github className="h-4 w-4 text-slate-600" />
                      </motion.a>
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-lg">{project.title}</CardTitle>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-slate-600">{project.rating}</span>
                      </div>
                    </div>
                    <CardDescription className="text-sm">{project.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.badges.slice(0, 3).map((badge, badgeIndex) => (
                        <Badge key={badgeIndex} variant="outline" className="text-xs">
                          {badge}
                        </Badge>
                      ))}
                      {project.badges.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.badges.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-sm text-slate-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{project.year}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{project.team}</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Badge variant={project.status === "Completed" ? "default" : "secondary"} className="text-xs">
                        {project.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Tertarik Berkolaborasi?</h2>
            <p className="text-xl text-slate-600 mb-8">
              Mari diskusikan proyek Anda dan wujudkan ide digital yang menakjubkan bersama-sama.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#contact-form">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    Mulai Proyek Baru
                  </Button>
                </motion.div>
              </Link>
              <Link href="/">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="outline" size="lg">
                    Kembali ke Beranda
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
