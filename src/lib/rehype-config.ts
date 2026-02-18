import { getHighlighter } from "shiki"
import type { Element } from "hast"

/**
 * Rehype Pretty Code Configuration
 * Handles syntax highlighting with Shiki and support for Twoslash annotations
 */
export const rehypePrettyCodeOptions = {
  theme: "vesper",
  keepBackground: true,
  defaultLang: "plaintext",
  
  // Line highlighting support - use !!start and !!end comments
  onVisitLine(node: Element) {
    if (node.children.length === 0) {
      node.children = [{ type: "text", value: " " }]
    }
  },

  onVisitHighlightedLine(node: Element) {
    if (!node.properties) return
    const cls = node.properties.className
    if (Array.isArray(cls)) {
      cls.push("highlighted")
    } else {
      node.properties.className = cls ? [cls as string, "highlighted"] : ["highlighted"]
    }
  },

  onVisitHighlightedChars(node: Element) {
    if (!node.properties) {
      node.properties = { className: ["chroma"] }
      return
    }
    const cls = node.properties.className
    if (Array.isArray(cls)) {
      cls.push("chroma")
    } else {
      node.properties.className = cls ? [cls as string, "chroma"] : ["chroma"]
    }
  },

  // Language-specific handling
  transformers: [
    {
      pre(node: Element) {
        // Maintain existing styling structure
        node.properties = { ...node.properties, className: ["shiki", "bg-[#111]"] }
      },
      code(node: Element) {
        node.properties = { ...node.properties, className: ["shiki-code"] }
      },
    },
  ],
}

/**
 * Get configured Shiki highlighter
 * Optimized for dark theme with support for multiple languages
 */
export async function getConfiguredHighlighter() {
  return getHighlighter({
    themes: ["vesper", "vitesse-light"],
    langs: [
      "javascript",
      "typescript",
      "jsx",
      "tsx",
      "python",
      "sql",
      "html",
      "css",
      "bash",
      "json",
      "yaml",
      "markdown",
      "rust",
      "go",
      "java",
      "cpp",
    ],
  })
}

// Twoslash configuration for TypeScript code annotations
// Users can add these comments to their code blocks:
// // ^? - Shows type of variable at this line
// // @ts-check - Enable TypeScript checking
// // @noImplicitAny: false - Override TS config
export const twoslashConfig = {
  enabled: true,
  // Twoslash will parse these and show type information
  defaultCompilerOptions: {
    strict: true,
    jsx: "react",
    target: "es2020",
  },
}
