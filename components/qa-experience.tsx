"use client"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Building2, Calendar, MapPin, Code, Users, Heart } from "lucide-react"
import Image from "next/image"

const experiences = [
  {
    position: "Frontend Developer",
    company: "PT. Metro Indonesian Software",
    location: "Padang",
    duration: "Mei 2024 - Sekarang",
    type: "Kontrak",
    category: "work",
    image: "/kerja_1.jpeg",
    companyLogo: "SH",
    companyColor: "bg-blue-600",
    description:
      "Mengembangkan berbagai proyek berbasis web seperti company profile, sistem informasi (ERP & manajemen), serta platform undangan online dengan fokus pada tampilan antarmuka yang responsif, interaktif, dan mudah digunakan.",
    responsibilities: [
      "Mengembangkan antarmuka aplikasi web menggunakan React.js/Vue.js.",
      "Menerjemahkan desain UI/UX menjadi kode yang fungsional.",
      "Membangun dan mengintegrasikan modul frontend untuk sistem ERP dan manajemen.",
      "Mendesain serta mengembangkan website company profile perusahaan dan klien.",
      "Membuat dan mengoptimalkan platform undangan online yang user-friendly.",
      "Berkoordinasi dengan tim backend untuk memastikan integrasi API berjalan lancar.",
      "Melakukan testing, debugging, dan maintenance aplikasi.",
    ],
    technologies: ["React.js", "Vue.js", "shadcn", "Tailwind CSS"],
  },
  {
    position: "Backend Developer",
    company: "PT. Metro Indonesian Software",
    location: "Padang",
    duration: "Feb 2024 - Apr 2024",
    type: "Internship",
    category: "work",
    image: "/kerja_1.jpeg",
    companyLogo: "DA",
    companyColor: "bg-purple-600",
    description:
      "Mengembangkan backend API untuk sistem informasi peminjaman ruangan, termasuk pengelolaan data, autentikasi pengguna, serta integrasi dengan frontend.",
    responsibilities: [
      "Membangun RESTful API menggunakan Node.js dan Express.",
      "Mengelola database dengan Sequelize untuk menyimpan data peminjaman ruangan.",
      "Menerapkan autentikasi dan otorisasi pengguna.",
      "Berkoordinasi dengan tim frontend untuk integrasi API.",
      "Melakukan debugging, optimasi query, dan maintenance sistem.",
    ],
    technologies: ["Node.js", "Express", "Sequelize", "MySQL"],
  },
  {
    position: "Backend Developer",
    company: "Pemerintah Provinsi Sumatera Barat",
    location: "Padang",
    duration: "Jan 2024 - Feb 2024",
    type: "Internship",
    category: "work",
    image: "/kantor-gubernur.jpg",
    companyLogo: "FL",
    companyColor: "bg-green-600",
    description:
      "Mengembangkan backend API untuk Sistem Pendukung Keputusan (SPK) Pegawai Terbaik dan Sistem Survei Kepuasan Masyarakat.",
    responsibilities: [
      "Membangun RESTful API menggunakan Node.js dan Express.",
      "Mengelola database dengan Sequelize dan MySQL.",
      "Berkolaborasi dengan tim frontend untuk integrasi sistem.",
    ],
    technologies: ["Node.js", "Express", "Sequelize", "MySQL"],
  },  
  {
    position: "Tech Community Organizer",
    company: "Local Developer Meetup",
    location: "Jakarta",
    duration: "2023 - Sekarang",
    type: "Volunteer",
    category: "organization",
    image: "/placeholder-u721m.png",
    companyLogo: "TM",
    companyColor: "bg-orange-600",
    description: "Organize monthly meetup untuk developer lokal dan knowledge sharing.",
    responsibilities: [
      "Planning dan organize meetup events",
      "Cari speaker dan topik menarik",
      "Manage komunitas developer",
      "Facilitate networking sessions",
    ],
    technologies: ["Event Management", "Community Building", "Public Speaking"],
  },
  {
    position: "Mentor",
    company: "Indonesia Digital Academy",
    location: "Online",
    duration: "2023",
    type: "Volunteer",
    category: "organization",
    image: "/placeholder-u721m.png",
    companyLogo: "IDA",
    companyColor: "bg-red-600",
    description: "Mentor junior developers dalam program frontend development.",
    responsibilities: [
      "1-on-1 mentoring sessions",
      "Code review dan feedback",
      "Career guidance",
      "Technical problem solving",
    ],
    technologies: ["Mentoring", "Teaching", "Code Review"],
  },
]

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

export default function Experience() {
  const workExperiences = experiences.filter((exp) => exp.category === "work")
  const organizationExperiences = experiences.filter((exp) => exp.category === "organization")

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Pengalaman</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Perjalanan dari freelancer sampai sekarang, plus kegiatan di komunitas dan organisasi.
          </p>
        </motion.div>

        {/* Work Experience */}
        <div className="mb-12">
          <motion.div
            className="flex items-center space-x-3 mb-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Building2 className="h-6 w-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-slate-900">Pekerjaan</h3>
          </motion.div>

          <div className="space-y-6">
            {workExperiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all overflow-hidden">
                  <div className="grid lg:grid-cols-4 gap-0">
                    <div className="relative h-48 lg:h-auto overflow-hidden">
                      <Image
                        src={experience.image || "/placeholder.svg"}
                        alt={experience.company}
                        width={300}
                        height={200}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                      <div className="absolute top-3 left-3">
                        <div
                          className={`${experience.companyColor} w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg`}
                        >
                          {experience.companyLogo}
                        </div>
                      </div>

                      <div className="absolute bottom-3 left-3">
                        <Badge variant="secondary" className="bg-white/90 text-slate-800 text-xs">
                          {experience.type}
                        </Badge>
                      </div>
                    </div>

                    <div className="lg:col-span-3 p-6">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-slate-900 mb-1">{experience.position}</h4>
                          <div className="flex items-center space-x-2 mb-2">
                            <Building2 className="h-4 w-4 text-slate-500" />
                            <span className="font-medium text-slate-700">{experience.company}</span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-slate-500">
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3" />
                              <span>{experience.duration}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-3 w-3" />
                              <span>{experience.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-slate-600 mb-4">{experience.description}</p>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-semibold text-slate-900 mb-2 text-sm">Yang dikerjain:</h5>
                          <ul className="space-y-1">
                            {experience.responsibilities.map((responsibility, resIndex) => (
                              <li key={resIndex} className="flex items-start space-x-2 text-slate-600">
                                <div className="w-1 h-1 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                                <span className="text-sm">{responsibility}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h5 className="font-semibold text-slate-900 mb-2 text-sm flex items-center">
                            <Code className="h-3 w-3 mr-1" />
                            Tech stack:
                          </h5>
                          <div className="flex flex-wrap gap-1">
                            {experience.technologies.map((technology, techIndex) => (
                              <Badge key={techIndex} variant="secondary" className="text-xs px-2 py-1">
                                {technology}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Organization Experience */}
        <div className="mb-12">
          <motion.div
            className="flex items-center space-x-3 mb-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Heart className="h-6 w-6 text-red-600" />
            <h3 className="text-2xl font-bold text-slate-900">Organisasi & Komunitas</h3>
          </motion.div>

          <div className="space-y-6">
            {organizationExperiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all overflow-hidden">
                  <div className="grid lg:grid-cols-4 gap-0">
                    <div className="relative h-48 lg:h-auto overflow-hidden">
                      <Image
                        src={experience.image || "/placeholder.svg"}
                        alt={experience.company}
                        width={300}
                        height={200}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                      <div className="absolute top-3 left-3">
                        <div
                          className={`${experience.companyColor} w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg`}
                        >
                          {experience.companyLogo}
                        </div>
                      </div>

                      <div className="absolute bottom-3 left-3">
                        <Badge variant="secondary" className="bg-white/90 text-slate-800 text-xs">
                          {experience.type}
                        </Badge>
                      </div>
                    </div>

                    <div className="lg:col-span-3 p-6">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-slate-900 mb-1">{experience.position}</h4>
                          <div className="flex items-center space-x-2 mb-2">
                            <Users className="h-4 w-4 text-slate-500" />
                            <span className="font-medium text-slate-700">{experience.company}</span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-slate-500">
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3" />
                              <span>{experience.duration}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-3 w-3" />
                              <span>{experience.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-slate-600 mb-4">{experience.description}</p>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-semibold text-slate-900 mb-2 text-sm">Yang dikerjain:</h5>
                          <ul className="space-y-1">
                            {experience.responsibilities.map((responsibility, resIndex) => (
                              <li key={resIndex} className="flex items-start space-x-2 text-slate-600">
                                <div className="w-1 h-1 bg-red-600 rounded-full mt-2 flex-shrink-0" />
                                <span className="text-sm">{responsibility}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h5 className="font-semibold text-slate-900 mb-2 text-sm flex items-center">
                            <Heart className="h-3 w-3 mr-1" />
                            Skills:
                          </h5>
                          <div className="flex flex-wrap gap-1">
                            {experience.technologies.map((technology, techIndex) => (
                              <Badge
                                key={techIndex}
                                variant="outline"
                                className="text-xs px-2 py-1 border-red-200 text-red-700"
                              >
                                {technology}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Simple summary */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-lg p-6 shadow-lg max-w-2xl mx-auto">
            <p className="text-slate-600">
              Dari mulai freelance sampai sekarang kerja di software house, sambil aktif di komunitas tech. Senang bisa
              sharing knowledge dan belajar bareng! 🚀
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
