import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-5 flex justify-between items-center">
      <h1 className="text-2xl font-bold">Travel Explorer</h1>

      <nav>
        <ul className="flex gap-6 font-medium">
          <li>
            <Link className="hover:text-yellow-300 transition duration-300" href="/">Home</Link>
          </li>

          <li>
            <Link className="hover:text-yellow-300 transition duration-300" href="/about">About</Link>
          </li>

          <li>
            <Link className="hover:text-yellow-300 transition duration-300" href="/services">Services</Link>
          </li>

          <li>
            <Link className="hover:text-yellow-300 transition duration-300" href="/blog">Blog</Link>
          </li>

          <li>
            <Link className="hover:text-yellow-300 transition duration-300" href="/students">Students</Link>
          </li>

          <li>
            <Link className="hover:text-yellow-300 transition duration-300" href="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}