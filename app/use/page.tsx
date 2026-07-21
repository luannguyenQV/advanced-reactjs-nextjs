import Link from 'next/link'
import Item from './item'
import CodeBlock from '../components/code-block'

export default async function Use() {
  const fetchData = async () => {
    return await fetch('https://jsonplaceholder.typicode.com/todos/1').then(r => r.json())
  }

  const fetchDataPromise = fetchData()

  const code = `
    const fetchData = async () => {
      return await fetch('https://jsonplaceholder.typicode.com/todos/1').then(r => r.json())
    }

    export default function Use() {
      const fetchDataPromise = fetchData()

      return (
        <div>
          <Item fetchData={fetchDataPromise} />
        </div>
      )
    }
  `

  return (
    <div>
      <h1 className='text-lg font-bold'><code>use</code> basic</h1>

      <div className='py-10'>
        <blockquote className="italic tracking-tight border-l px-4">
          Call use with a Promise to read its resolved value. The component will suspend while the Promise is pending.
        </blockquote>

        <div className='py-10'>
          <p>This is a demo of fetching data with <code><b>use</b></code></p>
          <p>Step 1. Start the fetch in a server component, but <b>don't await it</b> keep the promise unresolved</p>
          <p>Step 2. Pass that pending promise down to the child as a prop</p>
          <p>Step 3. Child calls <code><b>use</b></code> to read it, and suspends until it resolves</p>
        </div>

        <div className='py-10'>
          <p>Without a <code>&lt;Suspense&gt;</code> around <code>Item</code>, the suspension bubbles up to the nearest
            boundary above it. Here that's the one <code>loading.tsx</code> creates automatically, so the
            <b> whole page</b> is replaced by its fallback instead of just the list.</p>
          <p>With no <code>loading.tsx</code> either, it bubbles to the route shell nothing streams until the fetch
            resolves.</p>
          <p>If we don't wrap it with Suspense, it will work like <Link href={'/server-component-api'}>Server Component with loading API</Link></p>
        </div>


        <div className='py-10'>
          <code>{'<Item>'}</code>
          <Item fetchData={fetchDataPromise} />
          <code>{'</Item>'}</code>
        </div>

        <CodeBlock code={code} />

        <Link href="/use-with-suspense">use with Suspense</Link>
      </div>
    </div>
  )
}