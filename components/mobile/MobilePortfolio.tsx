"use client"
import { motion } from "framer-motion"
import type React from "react"

import { useInView } from "react-intersection-observer"
import { useEffect } from "react"

const MobilePortfolio: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  useEffect(() => {
    if (inView) {
      console.log("MobilePortfolio section is in view!")
    }
  }, [inView])

  const projects = [
    {
      title: "Project 1",
      description: "A brief description of project 1.",
      imageUrl: "https://via.placeholder.com/300x200",
      link: "#",
    },
    {
      title: "Project 2",
      description: "A brief description of project 2.",
      imageUrl: "https://via.placeholder.com/300x200",
      link: "#",
    },
    {
      title: "Project 3",
      description: "A brief description of project 3.",
      imageUrl: "https://via.placeholder.com/300x200",
      link: "#",
    },
  ]

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  }

  return (
    <motion.section
      id="mobile-portfolio"
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="py-16 bg-gray-800"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-semibold text-center text-white mb-8">Mobile Portfolio</h2>
        <div className="grid grid-cols-1 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="rounded-lg shadow-md bg-gray-700 overflow-hidden">
              <img
                src={project.imageUrl || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-white">{project.description}</p>
                <a href={project.link} className="inline-block mt-4 text-blue-500 hover:underline">
                  Learn More
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export { MobilePortfolio }
export default MobilePortfolio
