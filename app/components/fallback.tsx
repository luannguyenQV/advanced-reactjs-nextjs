export default function Fallback({ title = 'loading...' }) {
  return (
    <div className="border-8 border-dash border-red-500 p-4 h-full">
      {title}
    </div>
  )
}