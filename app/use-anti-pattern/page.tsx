import { Suspense } from 'react'
import ItemUseAntiPattern from './item-use-anti'


export default async function Use() {
  return (
    <div>
      <h1 className='text-lg font-bold'><b><code>use</code></b> Anti-Pattern</h1>

      <div className='py-10'>
        <p>- Creating a Promise inside a Client Component builds a brand-new Promise on every render.</p>
        <p>- <b><code>use</code></b> has never seen that Promise, so it suspends and the re-render creates yet another one.</p>
        <p>- Nothing ever settles: the API is called forever.</p>
      </div>

      <div className='py-10'>
        <Suspense>
          <ItemUseAntiPattern />
        </Suspense>
      </div>
    </div>
  )
}