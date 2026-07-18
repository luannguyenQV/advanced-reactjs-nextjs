import Link from "next/link";

export default function Nav() {
  return (
    <nav>
      <ul className="">
        <li className="">
          <Link href={"/"} className="underline">home</Link>
        </li>
      </ul>
    </nav>
  )
}