import { Header } from "@/components/header"
import { Item, SectionList } from "@/components/section-list"
import { BlogSection } from "@/components/blog-section"
import { LinksSection } from "@/components/links-section"

const workItems: Item[] = [
  {
    title: "Proeffico solutions Pvt Ltd",
    role: "Associate Software Engineer",
    period: "may 2025 - july 2025",
    description: "Worked on Jetson Xavier Nx and created solutions that benifited the company and the clients",
    href: "https://www.oil-india.com",
  },
  {
    title: "Oil India Limited",
    role: "AI engineer",
    period: "may 2025 - june 2025",
    description: "built an easier database fetching strategy using RAG ",
    href: "https://www.oil-india.com",
  },

  {
    title: "Finlatics",
    role: "Machine Learning Trainee",
    period: "may 2024 - jun 2024",
    description:
      " Delivered 3 full-scale industry projects leveraging datasets using Python and extracted meaningful business insights,enhancing stakeholder clarity and decision-making.",
    href: "https://www.finlatics.com/",
  },
]

const projectItems = [
  {
    title: "JunkWunk",
    role: "Ideator and Developer",
    description:
      " project for RAG pickers which helps them find the best routes to collect waste and also provides a platform to connect with customers",
    href: "https://github.com/prax860/JunkWunk",
  },
  {
    title: "QUEEZ",
    role: "Developer",
    description: " QUIZ platform which makes learning fun and engaging",
    href: "https://github.com/ABBEY-ANYTHING/QUEEZ",
  },
]

export default function HomePage() {
  return (
    <>
      <Header />
      <SectionList title="work" items={workItems} />
      <BlogSection />
      <SectionList
        title="projects"
        items={projectItems}
        viewAllHref="/projects"
        viewAllText="all projects"
      />
      <LinksSection />
    </>
  )
}
