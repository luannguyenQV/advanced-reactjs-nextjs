import Link from "next/link";

export default function Nav() {
  return (
    <nav className="py-2 bg-gray-200 px-4">
      <ul className="">
        <li className="">
          <Link href={"/"} className="underline">home</Link>
        </li>
      </ul>
    </nav>
  )
}