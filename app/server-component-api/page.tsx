const fetchData = async () => {
  return await fetch('https://jsonplaceholder.typicode.com/todos/1').then(r => r.json())
}

export default async function ServerComponent() {
  const data  = await fetchData()

  return (
    <div>
      <h1 className='text-lg font-bold'>Server Component</h1>

      <div className='py-10'>
        <p>Todo 1: {data.title}</p>
      </div>
    </div>
  )
}