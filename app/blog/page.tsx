import Link from "next/link";

export default function Blog() {
  return (
    <div className="max-w-4xl mx-auto text-center mt-10">
      <h1 className="text-4xl font-bold mb-6">Blog Page</h1>

      <p className="mb-6 text-gray-600">
        Click on any blog to view its details.
      </p>

      <div className="flex justify-center gap-4">
        <Link
          href="/blog/react"
          className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-gray-700"
        >
          React
        </Link>

        <Link
          href="/blog/nextjs"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-gray-700"
        >
          Next.js
        </Link>

        <Link
          href="/blog/javascript"
          className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-gray-700"
        >
          JavaScript
        </Link>
      </div>
    </div>
  );
}