export default function Contact() {
  return (
    <main className="max-w-3xl mx-auto p-6">

      <h1 className="text-3xl font-bold text-center mb-8">
        Contact Us
      </h1>

      <form className="bg-white shadow rounded-xl p-6 space-y-4">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full border p-3 rounded"
        />

        <textarea
          placeholder="Your Message"
          className="w-full border p-3 rounded"
          rows={4}
        />

        <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800">
          Send Message
        </button>

      </form>
    </main>
  );
}