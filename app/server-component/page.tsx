import { setTimeout as sleep } from 'node:timers/promises'
import Nav from '../components/nav'

// FE need to wait 3s to render full page
export default async function ServerComponent() {
  // Waits 3s, then resolves to 'xxx'
  const delay = await sleep(3000, Date.now())

  return (
    <div>
      <Nav />
      <h1 className='text-lg font-bold'>Server Component</h1>

      <div>
        <p>This is a ServerComponent</p>
        <p>This page will wait 5s to render full of page because it waits 5s</p>

        <p>Data from async: {delay}</p>
      </div>
    </div>
  )
}