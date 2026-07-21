'use client'

import { use } from 'react'

export default function Item({ fetchData }: {
  fetchData: Promise<any>
}) {
  const data = use(fetchData)

  return (
    <div className='bg-gray-50 p-2 min-h-20'>
      Todo 1: {data?.title}
    </div>
  )
}