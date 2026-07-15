import Link from "next/link"

const links = [
  { title: "email", href: "mailto:gprakhar860@gmail.com" },
  { title: "x.com", href: "https://x.com/PrakharGup38028" },
  { title: "github", href: "https://github.com/prax860" },
  { title: "linkedin", href: "https://www.linkedin.com/in/prakhar-gupta-b12886268" },
  { title: "book a call", href: "https://cal.com/prakhar-gupta-uxhvfo" },
]

export function LinksSection() {
  return (
    <section className="animate-on-scroll">
      <h2 className="text-2xl font-bold mb-6 flex items-center text-white">
        <span className="text-accent mr-2">✦</span> links
      </h2>
      <div className="flex flex-wrap gap-4 text-sm">
        {links.map((link, index) => (
          <Link
            key={index}
            href={link.href}
            className="text-gray-400 hover:text-accent transition-colors duration-200 card"
          >
            {link.title}
          </Link>
        ))}
      </div>
    </section>
  )
}
