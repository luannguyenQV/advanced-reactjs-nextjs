import { Suspense } from 'react'
import Item from '../use/item'
import Fallback from '../components/fallback'
import ItemUse from '../use/item-use'

const fetchData = async () => {
  return await fetch('https://jsonplaceholder.typicode.com/todos/1').then(r => r.json())
}

export default async function Use() {
  const fetchDataPromise = fetchData()
 
  return (
    <div>
      <h1 className='text-lg font-bold'><code>use</code> component should be wrapped inside Suspense</h1>

      <div className='py-10'>
        <blockquote className="italic tracking-tight border-l px-4">
          Call use with a Promise to read its resolved value. The component will suspend while the Promise is pending.
        </blockquote>

        <div className="py-10">
          <p>This component is wrapped with Suspense with props is a promise & use <code>use</code> to sync the data:</p>
        </div>

        <div className='py-10'>
          <code>{'<Suspense>'}</code>
          <Suspense fallback={<Fallback title="Suspense with use..." />}>
            <Item fetchData={fetchDataPromise} />
          </Suspense>
          <code>{'</Suspense>'}</code>
        </div>

        <div className="py-10">
          <p>- fetchData should be prepared in Server Component (not re-render) and paste as props to child component.</p>
        </div>
      </div>
    </div>
  )
}