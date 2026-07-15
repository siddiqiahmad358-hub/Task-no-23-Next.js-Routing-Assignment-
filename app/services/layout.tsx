import Link from "next/link";

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="p-6">
      <h2 className="text-4xl font-bold text-center text-blue-700 mb-6">
        Our Services
      </h2>

      <nav className="flex justify-center gap-6 mb-8">
        <Link
          href="/services/web-development"
          className="px-4 py-2 bg-blue-600 text-white border-3 border-gray-600 rounded-lg hover:bg-blue-700 transition"
        >
          Web Development
        </Link>

        <Link
          href="/services/mobile-development"
          className="px-4 py-2 bg-blue-600 text-white border-3 border-gray-600 rounded-lg hover:bg-blue-700 transition"
        >
          Mobile Development
        </Link>

        <Link
          href="/services/ui-ux"
          className="px-4 py-2 bg-blue-600 text-white border-3 border-gray-600 rounded-lg hover:bg-blue-700 transition"
        >
          UI/UX Design
        </Link>
      </nav>

      <div className="border border-blue-600 bg-black text-center w-2/4 mx-auto text-white rounded-lg p-6 shadow-md">
        {children}
      </div>
    </div>
  );
}