import Link from "next/link";

export default function Students() {
  return (
    <div className="max-w-4xl mx-auto text-center mt-10">
      <h1 className="text-4xl font-bold mb-6">
        Students Page
      </h1>

      <p className="text-gray-600 mb-6">
        Select any student to view details.
      </p>

      <div className="flex justify-center gap-4">
        <Link
          href="/students/1"
          className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Student 1
        </Link>

        <Link
          href="/students/25"
          className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Student 25
        </Link>

        <Link
          href="/students/100"
          className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Student 100
        </Link>
      </div>
    </div>
  );
}