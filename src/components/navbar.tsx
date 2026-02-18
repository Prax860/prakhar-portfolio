"use client"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"

export function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!navRef.current) return

    const ctx = gsap.context(() => {
      // Initial animation
      gsap.from(".nav-link", {
        opacity: 0,
        y: -20,
        stagger: 0.1,
        duration: 0.6,
        ease: "power3.out",
        delay: 0.2,
      })

      // Add hover animations
      const links = navRef.current?.querySelectorAll(".nav-link")
      links?.forEach((link) => {
        const handleMouseEnter = () => {
          gsap.to(link, {
            scale: 1.1,
            color: "#60a5fa",
            duration: 0.3,
            ease: "power2.out",
          })
        }

        const handleMouseLeave = () => {
          gsap.to(link, {
            scale: 1,
            color: "",
            duration: 0.3,
            ease: "power2.out",
          })
        }

        link.addEventListener("mouseenter", handleMouseEnter)
        link.addEventListener("mouseleave", handleMouseLeave)
      })
    }, navRef)

    const handleKeyPress = (event: KeyboardEvent) => {
      // Don't trigger if any input elements are focused or if event target is an input
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA" ||
        event.target instanceof HTMLInputElement
      ) {
        return
      }

      switch (event.key.toLowerCase()) {
        case "h":
          router.push("/")
          break
        case "b":
          router.push("/blog")
          break
        case "p":
          router.push("/projects")
          break
        case "s":
          router.push("/skills")
          break
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => {
      window.removeEventListener("keydown", handleKeyPress)
      ctx.revert()
    }
  }, [router])

  return (
    <nav ref={navRef} className="mb-12 flex justify-center px-4">
      <div className="border border-gray-900 rounded-full px-16 py-4 w-full max-w-4xl bg-black/20 backdrop-blur-sm">
        <div className="flex space-x-16 justify-center">
          <Link
            href="/"
            className={`nav-link transition-colors duration-200 text-sm ${
              pathname === "/" ? "text-cyan-400" : "hover:text-accent"
            }`}
          >
            [h] home
          </Link>
          <Link
            href="/blog"
            prefetch={true}
            className={`nav-link transition-colors duration-200 text-sm ${
              pathname.startsWith("/blog") ? "text-cyan-400" : "hover:text-accent"
            }`}
          >
            [b] blog
          </Link>
          <Link
            href="/projects"
            className={`nav-link transition-colors duration-200 text-sm ${
              pathname === "/projects" ? "text-cyan-400" : "hover:text-accent"
            }`}
          >
            [p] projects
          </Link>
          <Link
            href="/skills"
            className={`nav-link transition-colors duration-200 text-sm ${
              pathname === "/skills" ? "text-cyan-400" : "hover:text-accent"
            }`}
          >
            [s] skills
          </Link>
        </div>
      </div>
    </nav>
  )
}
