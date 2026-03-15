import Image from "next/image";

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto p-6">

      <h1 className="text-4xl font-bold text-center mb-10">
        Modern Web Solutions
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white rounded-xl shadow p-4">
          <Image
            src="/web.jpg"
            alt="Web Development"
            width={400}
            height={250}
            className="rounded-lg"
          />
          <h2 className="text-xl font-semibold mt-4">Web Development</h2>
          <p className="text-gray-600 mt-2">
            Fast and scalable modern websites built with Next.js.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-4">
          <Image
            src="/design.jpg"
            alt="UI Design"
            width={400}
            height={250}
            className="rounded-lg"
          />
          <h2 className="text-xl font-semibold mt-4">UI Design</h2>
          <p className="text-gray-600 mt-2">
            Beautiful responsive designs for modern applications.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-4">
          <Image
            src="/marketing.jpg"
            alt="Digital Marketing"
            width={400}
            height={250}
            className="rounded-lg"
          />
          <h2 className="text-xl font-semibold mt-4">Digital Marketing</h2>
          <p className="text-gray-600 mt-2">
            Grow your business with smart marketing strategies.
          </p>
        </div>

      </div>
    </main>
  );
}