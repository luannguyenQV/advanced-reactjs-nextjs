'use client'

import { use } from 'react'

export default function ItemUseAntiPattern() {
  async function fetchData () {
    return await fetch('https://jsonplaceholder.typicode.com/todos/1').then(r => r.json())
  }
 
  const data = use(fetchData())

  return (
    <div className='bg-gray-50 p-2'>
      Todo 1: {data?.title}
    </div>
  )
}