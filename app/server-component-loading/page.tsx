import { setTimeout as sleep } from 'node:timers/promises'
import Nav from '../components/nav'
import Link from 'next/link'

// FE need to wait 3s to render full page
export default async function ServerComponent() {
  // Waits 3s, then resolves to 'xxx'
  const delay = await sleep(3000, Date.now())

  return (
    <div>
       <Nav />
      <h1 className='text-lg font-bold'>Server Component</h1>

      <div className='py-10'>
        <p>- This is a ServerComponent</p>
        <p>- This one using <a href='https://nextjs.org/docs/app/api-reference/file-conventions/loading' className='underline' target='_blank'>loading.tsx page</a></p>
        <p>- Data from async: {delay}</p>

      </div>
    </div>
  )
}