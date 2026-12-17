import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join, resolve } from "node:path"

import { describe, expect, it } from "vitest"

// Repo-side invariants for the generated HCC-DOC2 web rendition. The converter
// itself is workspace tooling, so CI cannot rerun it; this test guards the
// published result: the file set, the local PDF, the landing page links and
// the llms.txt entry that the converter does not write.

const repoRoot = resolve((import.meta as ImportMeta & { dirname: string }).dirname, "..")
const route = "govern-science/policies/security-and-privacy-policies"
const routeUrl = `/${route}/`
const pdfFilename = "hunt-cloud-security-and-privacy-policies.pdf"

const pageDir = join(repoRoot, "docs", route)
const twinDir = join(repoRoot, "docs", "public", route)
const landingPage = join(repoRoot, "docs", "govern-science", "policies", "index.md")
const llmsFile = join(repoRoot, "docs", "public", "llms.txt")

const markdownFiles = (directory: string) =>
  readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .sort()

const generatedMarkdownFiles = () => [...markdownFiles(pageDir).map((file) => join(pageDir, file)), ...markdownFiles(twinDir).map((file) => join(twinDir, file))]

const read = (file: string) => readFileSync(file, "utf8")

describe("security and privacy policies web rendition", () => {
  it("publishes 12 HTML pages and 12 raw Markdown twins", () => {
    const pages = markdownFiles(pageDir)

    expect(pages).toHaveLength(12)
    expect(markdownFiles(twinDir)).toEqual(pages)
  })

  it("ships the authoritative PDF next to the raw twins", () => {
    const pdf = join(twinDir, pdfFilename)

    expect(existsSync(pdf)).toBe(true)
    expect(readFileSync(pdf).byteLength).toBeGreaterThan(0)
  })

  it("links the local PDF and the web pages from the policies landing page", () => {
    const landing = read(landingPage)

    expect(landing).toContain(`](${routeUrl}${pdfFilename})`)
    expect(landing).toContain(`](${routeUrl})`)
  })

  it("uses the local PDF link on the generated index page", () => {
    const index = read(join(pageDir, "index.md"))

    expect(index).toContain(`[HUNT Cloud Security and privacy policies](${pdfFilename})`)
    expect(index).toContain(`href: ${pdfFilename}`)
  })

  it("contains no localhost or legacy asset URLs", () => {
    const legacyAsset = `assets.hdc.ntnu.no/assets/policies/${pdfFilename}`

    for (const file of generatedMarkdownFiles()) {
      const text = read(file)

      expect(text, file).not.toContain("localhost")
      expect(text, file).not.toContain(legacyAsset)
    }
  })

  it("keeps the llms.txt entry in sync with the generated revision sentence", () => {
    const index = read(join(pageDir, "index.md"))
    const sentence = index.match(/^This is revision (\d+\.\d+) of the agent-friendly version of the HUNT Cloud Security and privacy policies from (\d{4}-\d{2}-\d{2})\. These pages contain (\d+) policies,/m)

    expect(sentence).not.toBeNull()
    const [, revision, revisionDate, policyCount] = sentence as RegExpMatchArray

    const chapters = index
      .split("## Policy chapters")[1]
      .split("## Formats")[0]
      .split("\n")
      .filter((line) => line.startsWith("- [")).length

    const llmsLine = read(llmsFile)
      .split("\n")
      .find((line) => line.startsWith("- [Security and privacy policies]"))

    expect(llmsLine).toBeDefined()
    expect(llmsLine).toContain(`revision ${revision}`)
    expect(llmsLine).toContain(`(${revisionDate})`)
    expect(llmsLine).toContain(`${policyCount} policies in ${chapters} chapters`)
  })
})
