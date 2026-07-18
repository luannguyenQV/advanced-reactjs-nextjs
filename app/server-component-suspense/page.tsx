import { Suspense } from 'react'
import Comp10s from './comp10s'
import Fallback from '../components/fallback'
import Link from 'next/link'
import Nav from '../components/nav'

// FE need to wait 10s to render full page
export default async function ServerComponent() {
  return (
    <div>
      <Nav />
      <h1 className='text-lg font-bold'>Server Component</h1>

      <div className='py-10'>
        <p>- This is async function ServerComponent with Suspense</p>
        <p>- Page is rendered immediately</p>
        <p>- Text will be rendered immediately without blocking</p>
        <p>- Instead of holding 5s like <Link href={'/server-component'} className='underline'>Server Component</Link></p>
      </div>

      <div className='border p-4'>
        <code>{`<Suspense>`}</code>
        <Suspense fallback={<Fallback />} >
          <Comp10s />
        </Suspense>
        <code>{`</Suspense>`}</code>
      </div>

      <div className='border p-4 mt-10'>
        <p>
          This is demo for two nested Async Component 
        </p>
        <code>{`<Suspense>`}</code>
        <Suspense fallback={<Fallback />} >
          <Comp10s>
            <Comp10s />
          </Comp10s>
        </Suspense>
        <code>{`</Suspense>`}</code>
      </div>

      <div className='border p-4 mt-10'>
        <p>
          This is demo for two nested Async Component but I have suspense for each one
        </p>
        <code>{`<Suspense>`}</code>
        <Suspense fallback={<Fallback />} >
          <Comp10s>
            <Suspense fallback={<Fallback />}>
              <Comp10s />
            </Suspense>
          </Comp10s>
        </Suspense>
        <code>{`</Suspense>`}</code>
      </div>

    </div>
  )
}