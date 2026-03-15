import Image from "next/image";

export default function Services() {
  return (
    <main className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-8 text-center">
        Our Services
      </h1>

      <div className="grid md:grid-cols-2 gap-8">

        <div>
          <Image
            src="/web.jpg"
            alt="Web Development"
            width={600}
            height={350}
            className="rounded-xl"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h2 className="text-2xl font-semibold mb-4">
            Professional Web Development
          </h2>
          <p className="text-gray-600">
            We build fast, scalable, and SEO-friendly websites using
            modern technologies like Next.js and TypeScript.
          </p>
        </div>

      </div>
    </main>
  );
}