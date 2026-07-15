import { ScrambleText } from "@/components/scramble-text"
import { ProjectCard } from "@/components/project-card"
import { Metadata } from "next"

const projects = [
   {
    title: "junk-wunk",
    description:"Android app for RAG pickers",
    role: "Ideator and developer",
    period: "jun 2024",
    achievements: [
      "Won 2nd place in Hackathon with 120+ teams",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Google Maps API",
      "Provider",
      "AWS Cognito",
      "AWS DynamoDB",
      "AWS S3",
      "AWS Lambda",
      "AWS API Gateway",
    ],
    href: "https://github.com/Prax860/JUNKWUNK",
  },
  
  {
    title: "QUEEZ",
    description: "QUIZ platform which makes learning fun and engaging",
    role: "developer",
    period: "mar 2024",
    achievements: [
      "Hackathon top 10 finalist among 100+ teams",
    ],
    technologies: ["flutter", "dart"],
    href: "https://github.com/ABBEY-ANYTHING/QUEEZ",
  },
     {
    title: "Imagify",
    description:"Image retrival system for cctv cameras realtime",
    role: "Internship(Developer)",
    period: "jun 2026",
    achievements: [
      "Created a real-time image retrieval system which used jetson to stream 17 cctv and caputre the footage and perform image retrival using embeddings and vector databases",
    ],
    technologies: [
"Python",
"OpenCV",
"PyTorch",
"TensorRT",
"FAISS",
"Chromadb",
"FastAPI",
"Jetson Xavier NX",
"Docker",
"Deepstream SDK",
"Gstreamer",
"CUDA"
    ],
    href: "https://github.com/Prax860/jetson-image-retrival",
  },
   {
    title: "olly",
    description: "Offline AI that converts natural language to SQL for PostgreSQL databases (demo version - government project)",
    role: "Developer (Internship)",
    period: "oil india limited",
    achievements: [
      "Built fully offline local-first AI system with LLaMA 3.2 inference",
      "Natural language to SQL conversion with enterprise-grade privacy",
      "Dockerized multi-service architecture with PostgreSQL integration",
      "No external APIs or server dependencies required",
    ],
    technologies: [
      "Next.js",
      "Tailwind CSS",
      "ShadCN/UI",
      "PostgreSQL",
      "Ollama",
      "LLaMA 3.2",
      "Docker",
      "Sequelize",
      "SQLAlchemy",
    ],
    href: "https://github.com/Prax860/Olly-AI",
  },

  {
    title: "Tweety",
    description: "MCP client for Twitter",
    role: "creator",
    period: "feb 2022",
    achievements: [
      "implemented a fully functional Twitter client using the MCP protocol",
    ],
    technologies: ["Javascript", "twitter api"],
    href: "https://github.com/prax860/tweety",
  },
]

export default function ProjectsPage() {
  return (
    <main className="animate-fade-in-up">
      <h1 className="text-4xl font-bold mb-8 text-white">
        <span className="text-accent mr-2">✦</span>
        <ScrambleText text="projects" />
      </h1>

      <p className="text-gray-400 mb-12 leading-relaxed">
        here are some of the projects i&apos;ve worked on. i love building applications
        that makes lives easier and i also like exploring new technologies
        along the way.
      </p>

      <div className="space-y-12">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </main>
  )
}

export const metadata: Metadata = {
  title: "Projects",
  description: "Some of the projects I've worked on.",
  openGraph: {
    images: [
      {
        url: "https://www.prax860.me/og/home?title=projects",
      },
    ],
  },
}
