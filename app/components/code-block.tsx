import { codeToHtml, type BundledLanguage } from 'shiki'

// Template literals written inline in JSX carry the surrounding indentation.
// Strip the shallowest indent so snippets can sit naturally in the markup.
function dedent(code: string) {
  const lines = code.replace(/\t/g, '  ').split('\n')

  while (lines.length && !lines[0].trim()) lines.shift()
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop()

  const indent = Math.min(
    ...lines.filter(line => line.trim()).map(line => line.match(/^ */)![0].length)
  )

  return lines.map(line => line.slice(indent)).join('\n')
}

export default async function CodeBlock({ code, lang = 'tsx' }: {
  code: string
  lang?: BundledLanguage
}) {
  // Shiki runs on the server only, so none of it is shipped to the client.
  // codeToHtml already returns a complete <pre><code>, so don't wrap it again.
  const html = await codeToHtml(dedent(code), {
    lang,
    theme: 'github-light',
  })

  return <div className='my-4' dangerouslySetInnerHTML={{ __html: html }} />
}
