import Link from 'next/link'
import Item from './item'
import { Suspense } from 'react'
import Fallback from '../components/fallback'

export default async function Use() {
  return (
    <div>
      <h1 className='text-lg font-bold'><code>use</code> basic</h1>

      <div className='py-10'>
        <code>{'<Suspense>'}</code>
        <Suspense fallback={<Fallback />}>
          <Item />
        </Suspense>
        <code>{'</Suspense>'}</code>
      </div>

      <div className='py-10'>
        <Link href="/use-with-suspense">use with Suspense</Link>
      </div>
    </div>
  )
}