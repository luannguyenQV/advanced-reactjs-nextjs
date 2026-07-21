'use client'

import { use } from 'react'

async function fetchData () {
  return await fetch('https://jsonplaceholder.typicode.com/todos/1').then(r => r.json())
}

export default function ItemUse() {
  const data = use(fetchData())

  return (
    <div className='bg-gray-50 p-2 min-h-20'>
      Todo 1: {data?.title}
    </div>
  )
}