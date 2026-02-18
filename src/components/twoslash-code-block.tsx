/**
 * Twoslash-enabled code block component
 * Shows type information and annotations inline in code
 * 
 * Usage in markdown:
 * ```ts twoslash
 * const greeting: string = "hello"
 * //    ^?
 * ```
 */

interface TwoslashAnnotation {
  line: number
  character: number
  text: string
  type: "error" | "info" | "type"
}

interface CodeBlockProps {
  code: string
  language?: string
  annotations?: TwoslashAnnotation[]
  showLineNumbers?: boolean
}

export function TwoslashCodeBlock({
  code,
  annotations = [],
  showLineNumbers = true,
}: CodeBlockProps) {
  const lines = code.split("\n")

  return (
    <div className="shiki-container">
      <pre className="shiki">
        <code>
          {lines.map((line, lineIndex) => {
            const lineAnnotations = annotations.filter(
              (a) => a.line === lineIndex + 1
            )

            return (
              <div key={lineIndex} className="code-line">
                {showLineNumbers && (
                  <span className="text-gray-600 mr-4">
                    {String(lineIndex + 1).padStart(3)}
                  </span>
                )}
                <span>{line}</span>
                {lineAnnotations.map((annotation, idx) => (
                  <div
                    key={idx}
                    className={`twoslash-${annotation.type}`}
                    title={annotation.text}
                  >
                    {annotation.type === "error" && "❌"}
                    {annotation.type === "info" && "ℹ️"}
                    {annotation.type === "type" && "📝"} {annotation.text}
                  </div>
                ))}
              </div>
            )
          })}
        </code>
      </pre>
    </div>
  )
}

/**
 * Parses Twoslash comments from code and extracts annotations
 * 
 * Supported formats:
 * // ^? - Display type at this position
 * // @error - Mark as error
 * // @info - Mark as info
 */
export function parseTwoslashAnnotations(code: string): {
  cleanCode: string
  annotations: TwoslashAnnotation[]
} {
  const annotations: TwoslashAnnotation[] = []
  const lines = code.split("\n")
  const cleanLines: string[] = []

  lines.forEach((line, lineIndex) => {
    // Check for Twoslash markers
    const typeMatch = line.match(/\/\/\s*\^\?/)
    const errorMatch = line.match(/\/\/\s*@error\s*(.*)/)
    const infoMatch = line.match(/\/\/\s*@info\s*(.*)/)

    if (typeMatch) {
      annotations.push({
        line: lineIndex,
        character: line.indexOf("//"),
        text: "Extract type information",
        type: "type",
      })
      cleanLines.push(line.replace(/\/\/\s*\^\?.*/, "").trimEnd())
    } else if (errorMatch) {
      annotations.push({
        line: lineIndex,
        character: 0,
        text: errorMatch[1] || "Error",
        type: "error",
      })
      cleanLines.push(line.replace(/\/\/\s*@error.*/, "").trimEnd())
    } else if (infoMatch) {
      annotations.push({
        line: lineIndex,
        character: 0,
        text: infoMatch[1] || "Info",
        type: "info",
      })
      cleanLines.push(line.replace(/\/\/\s*@info.*/, "").trimEnd())
    } else {
      cleanLines.push(line)
    }
  })

  return {
    cleanCode: cleanLines.join("\n"),
    annotations,
  }
}
