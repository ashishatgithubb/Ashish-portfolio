"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail, ExternalLink, Code, Database, Globe, Smartphone } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import React, { useEffect, useState } from "react"
import InteractiveBackground from "@/components/interactive-background"

export default function Portfolio() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const skills = {
    frontend: ["Wordpress", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Angular"],
    backend: ["Node.js", "Python", "Express", "FastAPI", "PostgreSQL", "MongoDB"],
    appdev: ["Wordpress","Mobile Apps", "Desktop Apps", "API Design", "Microservices", "Data Analysis", "Machine Learning"],
  }

   const projects = [
    {
      title: "Mahabharata Chronicles",
      description:
        "Interactive storytelling platform showcasing the epic tale of Mahabharata with character profiles, genealogy trees, timeline navigation, and immersive chapter-by-chapter narration.",
      tech: ["HTML5", "CSS3", "SASS", "JavaScript"],
      live: "https://assiniboinecreative.media/student/wid/2023/gireeshnaira/story%20assignment/",
      image: "/images/mahabharata.png", 
    },
    {
      title: "Bean Bliss Coffee Shop",
      description: "Modern coffee shop prototype featuring online ordering system, menu showcase, store locator, loyalty program, and seamless checkout experience.",
      tech: ["HTML5", "CSS3", "SASS", "JavaScript"],
      live: "https://assiniboinecreative.media/student/wid/2023/gireeshnaira/bean_bliss/",
      image: "/images/bean_bliss.png", 
    },
    {
      title: "Queries & Typography Showcase",
      description: "Design portfolio demonstrating advanced CSS queries, responsive typography experiments, font pairing techniques, and modern typesetting principles.",
      tech: ["HTML5", "CSS3", "SASS", "JavaScript"],
      live: "https://assiniboinecreative.media/student/wid/2023/gireeshnaira/frontend/Flexible%20Typesetting%20&%20Layout/",
      image: "/images/queries_typography.png",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-950 text-white relative">
      <InteractiveBackground />

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-gray-950/95 backdrop-blur supports-[backdrop-filter]:bg-gray-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-14 items-center">
          <div className="mr-4 flex">
            <Link href="/" className="mr-6 flex items-center space-x-2 group">
              <Code className="h-6 w-6 text-blue-400 group-hover:text-blue-300 transition-colors duration-200" />
              <span className="font-bold text-white group-hover:text-blue-300 transition-colors duration-200">
              Ashish Nair
              </span>
            </Link>
          </div>
          <h1 className="text-lg font-bold text-blue-400 ml-4"></h1>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              href="#about"
              className="text-gray-300 hover:text-white transition-colors duration-200 hover:scale-105 transform"
            >
              About
            </Link>
            <Link
              href="#skills"
              className="text-gray-300 hover:text-white transition-colors duration-200 hover:scale-105 transform"
            >
              Skills
            </Link>
            <Link
              href="#projects"
              className="text-gray-300 hover:text-white transition-colors duration-200 hover:scale-105 transform"
            >
              Projects
            </Link>
            <Link
              href="#contact"
              className="text-gray-300 hover:text-white transition-colors duration-200 hover:scale-105 transform"
            >
              Contact
            </Link>
          </nav>
          <div className="ml-auto flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="hover:bg-gray-800 hover:scale-110 transition-all duration-200"
            >
              <Link href="https://github.com" target="_blank">
                <Github className="h-4 w-4 text-gray-300 hover:text-white" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="hover:bg-gray-800 hover:scale-110 transition-all duration-200"
            >
              <Link href="www.linkedin.com/in/ashish-nair-322558298" target="_blank">
                <Linkedin className="h-4 w-4 text-gray-300 hover:text-white" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full py-24 md:py-32 overflow-hidden relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div
              className={`space-y-4 transform transition-all duration-1000 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"}`}
            >
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-gradient-to-r from-blue-400 via-purple-400 to-blue-600 bg-clip-text text-transparent animate-pulse">
                  Full-Stack Developer
                </h1>
                <p className="max-w-[600px] text-gray-300 md:text-xl leading-relaxed">
                  I build modern web applications with clean code, scalable architecture, and exceptional user
                  experiences.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button
                  size="lg"
                  asChild
                  className="bg-blue-600 hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-blue-500/25"
                >
                  <Link href="#projects">View My Work</Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white transform hover:scale-105 transition-all duration-200 bg-transparent"
                >
                  <Link href="#contact">Get In Touch</Link>
                </Button>
              </div>
            </div>
            <div
              className={`flex justify-center transform transition-all duration-1000 delay-300 ${isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
            >
              <div className="relative">
                <Image
                  src="/images/Image (24).jpg" 
                  alt="Alex Johnson - Full Stack Developer"
                  width={400}
                  height={400}
                  className="rounded-full border-4 border-blue-500/30 hover:border-blue-400/50 transition-all duration-300 hover:scale-105 shadow-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="w-full py-24 bg-gray-900/50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 transform hover:scale-105 transition-all duration-300">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-white mb-6">About Me</h2>
            <p className="text-gray-300 md:text-lg leading-relaxed">
              I'm a passionate full-stack developer with 3+ years of experience building web applications. I specialize
              in wordpress , modern JavaScript frameworks, cloud technologies, and creating scalable solutions that solve real-world
              problems. When I'm not coding, you'll find me contributing to open source projects or exploring the latest
              tech trends.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="w-full py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-white">Skills & Technologies</h2>
              <p className="text-gray-300 md:text-lg max-w-2xl mx-auto">
                I work with modern technologies to build robust, scalable applications
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                { title: "Frontend", icon: Globe, skills: skills.frontend, delay: "0ms" },
                { title: "Backend", icon: Database, skills: skills.backend, delay: "200ms" },
                { title: "Application Dev & Data Analysis", icon: Smartphone, skills: skills.appdev, delay: "400ms" },
              ].map((category, index) => (
                <Card
                  key={category.title}
                  className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transform hover:scale-105 hover:-translate-y-2 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 backdrop-blur-sm"
                  style={{ animationDelay: category.delay }}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      {React.createElement(category.icon, { className: "h-5 w-5 text-blue-400" })}
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="bg-gray-700 text-gray-200 hover:bg-blue-600 hover:text-white transition-all duration-200 hover:scale-110"
                          style={{ animationDelay: `${skillIndex * 100}ms` }}
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="w-full py-24 bg-gray-900/50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-white">Featured Projects</h2>
              <p className="text-gray-300 md:text-lg max-w-2xl mx-auto">
                Here are some of my recent projects that showcase my skills and experience
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <Card
                  key={index}
                  className="overflow-hidden bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transform hover:scale-105 hover:-translate-y-4 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 group backdrop-blur-sm"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="aspect-video relative overflow-hidden">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-white group-hover:text-blue-300 transition-colors duration-200">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-gray-300">{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-1">
                      {project.tech.map((tech, techIndex) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="text-xs border-gray-600 text-gray-300 hover:border-blue-400 hover:text-blue-300 transition-all duration-200"
                          style={{ animationDelay: `${techIndex * 50}ms` }}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        asChild
                        className="bg-blue-600 hover:bg-blue-700 transform hover:scale-105 transition-all duration-200"
                      >
                        <Link href={project.live} target="_blank">
                          <ExternalLink className="h-4 w-4 mr-1" />
                          Live Demo
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="w-full py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-8 transform hover:scale-105 transition-all duration-300">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-white">Let's Work Together</h2>
              <p className="text-gray-300 md:text-lg">
                I'm always interested in new opportunities and exciting projects. Let's discuss how we can bring your
                ideas to life.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                asChild
                className="bg-blue-600 hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-blue-500/25"
              >
                <Link href="mailto:ashishgnair5@gmail.com">
                  <Mail className="h-4 w-4 mr-2" />
                  Send Email
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white transform hover:scale-105 transition-all duration-200 bg-transparent"
              >
                <Link href="https://linkedin.com" target="_blank">
                  <Linkedin className="h-4 w-4 mr-2" />
                  LinkedIn
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-gray-900/50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2 group">
              <Code className="h-5 w-5 text-blue-400 group-hover:text-blue-300 transition-colors duration-200" />
              <span className="font-semibold text-white group-hover:text-blue-300 transition-colors duration-200">
              Ashish Nair
              </span>
            </div>
            <p className="text-sm text-gray-400">© {new Date().getFullYear()} Ashishnair. All rights reserved.</p>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="hover:bg-gray-800 hover:scale-110 transition-all duration-200"
              >
                <Link href="https://github.com" target="_blank">
                  <Github className="h-4 w-4 text-gray-400 hover:text-white" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="hover:bg-gray-800 hover:scale-110 transition-all duration-200"
              >
                <Link href="https://linkedin.com" target="_blank">
                  <Linkedin className="h-4 w-4 text-gray-400 hover:text-white" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="hover:bg-gray-800 hover:scale-110 transition-all duration-200"
              >
                <Link href="mailto:ashishgnair5@gmail.com">
                  <Mail className="h-4 w-4 text-gray-400 hover:text-white" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
