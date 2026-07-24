import Link from "next/link";

const pages = [
  {
    link: '/client-component',
    title: 'Client Component'
  },
  {
    link: '/server-component',
    title: "Server Component"
  },
  {
    link: '/server-component-loading',
    title: "Server Component NextJs Loading"
  },
  {
    link: '/server-component-suspense',
    title: "Server Component Suspense"
  },
  {
    link: '/use',
    title: "Use"
  },
  {
    link: '/use-with-suspense',
    title: "Use with Suspense (best practice)"
  }, {
    link: '/use-with-suspense-v2',
    title: "Use with Suspense v2"
  }
]

export default function Home() {
  // default: all component will be pre-rendered in server
  console.log("server:rendering")

  return (
    <div className="mt-4">
      <h1 className='text-lg font-bold'>ReactJS & NextJS principle</h1>

      <div className="py-10">
        <ul>
          {pages.map(page => {
            return (
              <li key={page.link}>
                <Link href={page.link} className="underline">{page.title}</Link>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  );
}
