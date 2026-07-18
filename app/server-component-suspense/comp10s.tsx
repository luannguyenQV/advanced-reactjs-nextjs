import { setTimeout as sleep } from 'node:timers/promises'

export default async function Comp10s({ children }: {
  children?: React.ReactNode
}) {
  // Waits 10s, then resolves to 'xxx'
  const delay = await sleep(5000, Date.now())

  return (
    <div className='border'>
      Async function with delay 5s
      Time: {delay}

      {
        children ? <div className='px-4'>
          {children}
        </div> : null
      }
    </div>
  )
}