"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Trophy, Award, BookOpen, Users, Target } from "lucide-react"

const achievements = [
  {
    category: "Business & Entrepreneurship",
    icon: Trophy,
    color: "text-yellow-600",
    items: [
      {
        title: "Juara 2 Startup Competition",
        organizer: "Universitas Indonesia",
        year: "2023",
        description: "Ide startup di bidang teknologi pendidikan dengan fokus pada pembelajaran online.",
        skills: ["Business Planning", "Pitching", "Market Research", "Team Leadership"],
      },
      {
        title: "Finalist Business Plan Competition",
        organizer: "Kementerian Koperasi dan UKM",
        year: "2022",
        description: "Business plan untuk startup teknologi pemberdayaan UMKM melalui platform digital.",
        skills: ["Strategic Planning", "Financial Modeling", "Presentation"],
      },
      {
        title: "Best Innovation Award",
        organizer: "Tech Startup Summit",
        year: "2023",
        description: "Penghargaan untuk ide inovasi terbaik dalam kategori digital solution.",
        skills: ["Problem Solving", "Creative Thinking", "Innovation"],
      },
    ],
  },
  {
    category: "Learning & Development",
    icon: BookOpen,
    color: "text-blue-600",
    items: [
      {
        title: "Full Stack Web Development Bootcamp",
        organizer: "Dicoding Indonesia",
        year: "2022",
        description: "Intensive bootcamp covering React, Node.js, database management, dan deployment.",
        skills: ["React", "Node.js", "PostgreSQL", "Git", "Deployment"],
      },
      {
        title: "Frontend Development Training",
        organizer: "Various Online Platforms",
        year: "2021-2023",
        description: "Continuous learning melalui berbagai platform online untuk upgrade skills.",
        skills: ["React", "TypeScript", "Performance Optimization", "Testing"],
      },
      {
        title: "JavaScript Fundamentals",
        organizer: "Self-Learning & Practice",
        year: "2020-2021",
        description: "Belajar fundamental programming concepts dan problem-solving techniques.",
        skills: ["JavaScript", "Algorithms", "Data Structures", "Problem Solving"],
      },
    ],
  },
  {
    category: "Community & Leadership",
    icon: Users,
    color: "text-purple-600",
    items: [
      {
        title: "Tech Community Organizer",
        organizer: "Local Developer Meetup",
        year: "2023 - Present",
        description: "Mengorganisir monthly meetup untuk developer lokal dan memfasilitasi knowledge sharing.",
        skills: ["Event Management", "Community Building", "Public Speaking"],
      },
      {
        title: "Mentor Program",
        organizer: "Indonesia Digital Academy",
        year: "2023",
        description: "Mentor untuk junior developers dalam program pengembangan skill frontend development.",
        skills: ["Mentoring", "Knowledge Transfer", "Communication"],
      },
    ],
  },
]

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

export default function Achievements() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Achievements & Learning</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Perjalanan pengembangan diri melalui kompetisi bisnis, continuous learning, dan kontribusi komunitas.
          </p>
        </motion.div>

        <motion.div
          className="space-y-12"
          initial="initial"
          whileInView="animate"
          variants={staggerContainer}
          viewport={{ once: true }}
        >
          {achievements.map((category, categoryIndex) => (
            <motion.div key={categoryIndex} variants={fadeInUp}>
              <div className="mb-8">
                <div className="flex items-center space-x-3 mb-6">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: categoryIndex * 0.5 }}
                  >
                    <category.icon className={`h-8 w-8 ${category.color}`} />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-slate-900">{category.category}</h3>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((achievement, achievementIndex) => (
                    <motion.div
                      key={achievementIndex}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: achievementIndex * 0.1 }}
                      whileHover={{
                        scale: 1.02,
                        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                      }}
                      viewport={{ once: true }}
                    >
                      <Card className="border-0 shadow-lg hover:shadow-xl transition-all h-full">
                        <CardHeader>
                          <div className="flex items-start justify-between mb-2">
                            <Award className={`h-6 w-6 ${category.color} flex-shrink-0 mt-1`} />
                            <Badge variant="outline" className="text-xs">
                              {achievement.year}
                            </Badge>
                          </div>
                          <CardTitle className="text-lg leading-tight">{achievement.title}</CardTitle>
                          <CardDescription className="text-sm font-medium text-slate-500">
                            {achievement.organizer}
                          </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          <p className="text-sm text-slate-600 leading-relaxed">{achievement.description}</p>

                          <div>
                            <h5 className="text-xs font-semibold text-slate-700 mb-2 flex items-center">
                              <Target className="h-3 w-3 mr-1" />
                              Key Skills
                            </h5>
                            <div className="flex flex-wrap gap-1">
                              {achievement.skills.map((skill, skillIndex) => (
                                <motion.div
                                  key={skillIndex}
                                  initial={{ opacity: 0, scale: 0 }}
                                  whileInView={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: skillIndex * 0.05 }}
                                  whileHover={{ scale: 1.05 }}
                                  viewport={{ once: true }}
                                >
                                  <Badge variant="secondary" className="text-xs">
                                    {skill}
                                  </Badge>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "8+", label: "Awards & Achievements", icon: Trophy },
              { number: "3+", label: "Business Competitions", icon: Award },
              { number: "500+", label: "Learning Hours", icon: BookOpen },
              { number: "2+", label: "Community Contributions", icon: Users },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="space-y-2"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: index * 0.3 }}
                >
                  <stat.icon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                </motion.div>
                <div className="text-3xl font-bold text-slate-900">{stat.number}</div>
                <div className="text-sm text-slate-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-lg p-6 shadow-lg max-w-2xl mx-auto">
            <h4 className="text-lg font-semibold text-slate-900 mb-2">Continuous Learning & Growth</h4>
            <p className="text-slate-600 mb-4">
              Kombinasi antara technical skills dan business mindset memberikan perspektif unik dalam mengembangkan
              solusi teknologi yang impactful.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <Badge variant="outline" className="bg-gradient-to-r from-blue-50 to-blue-100">
                Entrepreneurial Mindset
              </Badge>
              <Badge variant="outline" className="bg-gradient-to-r from-purple-50 to-purple-100">
                Technical Skills
              </Badge>
              <Badge variant="outline" className="bg-gradient-to-r from-green-50 to-green-100">
                Community Impact
              </Badge>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
