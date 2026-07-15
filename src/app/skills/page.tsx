import type { Metadata } from "next"
import { ScrambleText } from "@/components/scramble-text"

export const metadata: Metadata = {
  title: "Skills",
  description: "Technologies and skills I specialize in",
  openGraph: {
    title: "Skills | Prakhar Gupta",
    description: "Technologies and skills I specialize in",
    url: "https://www.prax860.me/skills",
    type: "website",
  },
}

const skillCategories = [
  {
    name: "languages",
    skills: ["typescript", "javascript", "python", "c++", "sql", "bash", "java", "c"],
  },
  {
    name: "development",
    skills: [
      "reactjs",
      "nextjs",
      "nodejs",
      "expressjs",
      "Flutter",
      "ExpressJs",
      "Fastapi"
    ],
  },
  {
    name: "ai/ml tools",
    skills: ["langchain", "ollama" ,"openCV", "pytorch", "tensorflow", "huggingface", "Deepstream","tensorRT","CUDA","Onnx","triton server"],
  },
  {
    name: "databases & cloud",
    skills: ["postgresql", "mongodb", "redis", "firebase", "supabase", "aws"],
  },
  {
    name: "dev tools",
    skills: [
      "git",
      "github",
      "vs code",
      "linux/ubuntu",
      "terminal",
      "docker",
      "vercel",
    ],
  },
  {
    name: "specializations",
    skills: [
      "full stack development",
      "ai/ml integration",
      "real-time features",
      "responsive design",
      "rag systems",
      "Edge computing"
    ],
  },
]

export default function SkillsPage() {
  return (
    <main className="min-h-screen">
      <section className="mb-16">
        <h1 className="text-4xl font-bold mb-6 text-white">
          <span className="text-accent">✦</span> <ScrambleText text="skills" />
        </h1>
        <p className="text-gray-300 leading-relaxed mb-12 max-w-2xl">
          i&apos;ve been working with a diverse set of technologies and tools.
          here&apos;s what i&apos;m proficient in and constantly learning. i
          enjoy building scalable applications and solving complex problems.
        </p>

        <div className="space-y-12">
          {skillCategories.map((category) => (
            <div key={category.name} className="card">
              <h2 className="text-xl font-semibold mb-4 text-accent capitalize">
                {category.name}
              </h2>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-gray-900/50 border border-gray-800 text-gray-300 rounded text-sm hover:bg-gray-800/50 hover:border-accent/50 transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-6 bg-gray-900/30 border border-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold mb-3 text-white">
            Always Learning
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            the tech landscape is constantly evolving. i&apos;m currently
            exploring ai/ml applications, advanced system design patterns, and
            emerging web technologies. i believe in continuous learning and
            staying updated with industry trends.
          </p>
        </div>
      </section>
    </main>
  )
}
