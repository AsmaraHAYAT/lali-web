import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">NextSite</h1>

      <div className="flex gap-6">
        <Link href="/" className="hover:text-gray-300">Home</Link>
        <Link href="/services" className="hover:text-gray-300">Services</Link>
        <Link href="/contact" className="hover:text-gray-300">Contact</Link>
      </div>
    </nav>
  );
}