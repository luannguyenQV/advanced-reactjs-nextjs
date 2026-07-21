import { use } from 'react'


const fetchData = async () => {
  return await fetch('https://jsonplaceholder.typicode.com/todos/1').then(r => r.json())
}
export default function Item() {
  const fetchDataPromise = fetchData()
  const data = use(fetchDataPromise)

  return (
    <div className='bg-gray-50 p-2'>
      Todo 1: {data?.title}
    </div>
  )
}