"use client"

import React, { useMemo, useEffect, useRef } from "react"
import { motion, useAnimate } from "framer-motion"

interface Skill {
  name: string
  color: string
  category:
    | "frontend"
    | "state"
    | "ai"
    | "ai-engineering"
    | "backend"
    | "cloud"
}

const skills: Skill[] = [
  // Frontend
  { name: "React.js", color: "#06b6d4", category: "frontend" },
  { name: "Next.js (App Router)", color: "#a855f7", category: "frontend" },
  { name: "TypeScript", color: "#3b82f6", category: "frontend" },
  { name: "JavaScript (ES6+)", color: "#f59e0b", category: "frontend" },
  { name: "HTML5", color: "#f97316", category: "frontend" },
  { name: "Tailwind CSS", color: "#06b6d4", category: "frontend" },
  { name: "SCSS/SASS", color: "#ec4899", category: "frontend" },
  { name: "ShadCN/UI", color: "#a855f7", category: "frontend" },
  // State & Data Fetching
  { name: "TanStack Query", color: "#ec4899", category: "state" },
  { name: "SWR", color: "#3b82f6", category: "state" },
  { name: "Redux Toolkit", color: "#7c3aed", category: "state" },
  { name: "Zustand", color: "#06b6d4", category: "state" },
  { name: "REST API Integration", color: "#ec4899", category: "state" },
  // AI Integration
  { name: "LLM Integration", color: "#f97316", category: "ai" },
  { name: "RAG", color: "#8b5cf6", category: "ai" },
  { name: "Embeddings & Semantic Retrieval", color: "#a855f7", category: "ai" },
  { name: "Gemini API", color: "#06b6d4", category: "ai" },
  { name: "Groq API", color: "#7c3aed", category: "ai" },
  { name: "OpenRouter API", color: "#10b981", category: "ai" },
  // AI-Assisted Engineering
  { name: "Cursor", color: "#8b5cf6", category: "ai-engineering" },
  { name: "Claude Code", color: "#a855f7", category: "ai-engineering" },
  {
    name: "AGENTS.md Workflows",
    color: "#ec4899",
    category: "ai-engineering",
  },
  // Backend & Databases
  { name: "Node.js", color: "#10b981", category: "backend" },
  { name: "Express.js", color: "#10b981", category: "backend" },
  { name: "FastAPI (Python)", color: "#10b981", category: "backend" },
  { name: "Prisma ORM", color: "#a855f7", category: "backend" },
  { name: "PostgreSQL", color: "#3b82f6", category: "backend" },
  { name: "MongoDB", color: "#10b981", category: "backend" },
  { name: "Supabase (pgvector)", color: "#10b981", category: "backend" },
  // Cloud & Tooling
  { name: "Vercel", color: "#a855f7", category: "cloud" },
  { name: "Netlify", color: "#06b6d4", category: "cloud" },
  { name: "Render", color: "#3b82f6", category: "cloud" },
  { name: "AWS", color: "#f97316", category: "cloud" },
  { name: "Git", color: "#f97316", category: "cloud" },
  { name: "GitHub", color: "#a855f7", category: "cloud" },
]

const categoryLabels: Record<string, { label: string; color: string }> = {
  frontend: { label: "Frontend", color: "#06b6d4" },
  state: { label: "State & Data Fetching", color: "#ec4899" },
  ai: { label: "AI Integration", color: "#8b5cf6" },
  "ai-engineering": { label: "AI-Assisted Engineering", color: "#a855f7" },
  backend: { label: "Backend & Databases", color: "#10b981" },
  cloud: { label: "Cloud & Tooling", color: "#f97316" },
}

function SkillTag({
  skill,
  index,
}: {
  skill: Skill
  index: number
}) {
  const [scope, animate] = useAnimate()
  const hasStartedRef = useRef(false)

  const params = useMemo(
    () => ({
      floatY: 6 + Math.random() * 12,
      duration: 4 + Math.random() * 5,
      delay: Math.random() * 4,
      rotate: -2 + Math.random() * 4,
    }),
    [],
  )

  useEffect(() => {
    if (hasStartedRef.current) return
    hasStartedRef.current = true
    const timeout = setTimeout(() => {
      animate(
        scope.current,
        {
          y: [0, -params.floatY, params.floatY * 0.3, 0],
          rotate: [0, params.rotate, -params.rotate, 0],
        },
        {
          duration: params.duration,
          repeat: Infinity,
          ease: "easeInOut",
        },
      )
    }, params.delay * 1000)
    return () => clearTimeout(timeout)
  }, [animate, scope, params])

  return (
    <motion.div
      ref={scope}
      className="relative group cursor-default"
      initial={{ opacity: 0, scale: 0, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: 0.05 + index * 0.04,
        type: "spring",
        stiffness: 200,
        damping: 15,
      }}
      whileHover={{
        scale: 1.15,
        transition: { duration: 0.2 },
      }}
    >
      <span
        className="inline-flex items-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-medium backdrop-blur-xl border transition-all duration-300"
        style={{
          background: `${skill.color}08`,
          borderColor: `${skill.color}20`,
          color: `${skill.color}dd`,
          boxShadow: `0 0 10px ${skill.color}10`,
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget
          el.style.borderColor = `${skill.color}50`
          el.style.boxShadow = `0 0 25px ${skill.color}30, 0 0 50px ${skill.color}15`
          el.style.background = `${skill.color}15`
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget
          el.style.borderColor = `${skill.color}20`
          el.style.boxShadow = `0 0 10px ${skill.color}10`
          el.style.background = `${skill.color}08`
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{
            background: skill.color,
            boxShadow: `0 0 6px ${skill.color}80`,
          }}
        />
        {skill.name}
      </span>
    </motion.div>
  )
}

export default function SkillNebula() {
  return (
    <section
      id="skills"
      className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="text-xs tracking-[0.3em] uppercase text-neon-pink/70 font-medium">
          Tech Arsenal
        </span>
        <h2 className="font-[var(--font-outfit)] text-4xl sm:text-5xl font-bold mt-3 gradient-text">
          Skills
        </h2>
      </motion.div>

      <motion.div
        className="flex justify-center gap-3 sm:gap-6 mb-14 flex-wrap"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        {Object.entries(categoryLabels).map(([key, val]) => (
          <div
            key={key}
            className="flex items-center gap-2 text-xs text-theme-secondary"
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{
                background: val.color,
                boxShadow: `0 0 8px ${val.color}60`,
              }}
            />
            {val.label}
          </div>
        ))}
      </motion.div>

      <div className="max-w-5xl mx-auto relative min-h-[300px] flex items-center justify-center">
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
          {skills.map((skill, index) => (
            <SkillTag
              key={skill.name}
              skill={skill}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
