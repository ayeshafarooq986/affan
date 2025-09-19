export default function Home() {
  return (
    <main className="flex flex-col min-h-screen items-center justify-center bg-gradient-to-r from-blue-100 to-blue-300 p-10">
      {/* Big Circle Image with hover */}
      <img
        src="/img.jpg"
        alt="Home"
        width={300}
        height={300}
        className="rounded-full shadow-xl border-8 border-white hover:scale-110 transition duration-300 mb-8"
      />
      <h1 className="text-6xl font-black text-blue-900 tracking-wide">Welcome Home</h1>
      <p className="mt-6 text-lg text-gray-800 text-center max-w-2xl leading-8">
        This homepage is styled with gradients, hover effects, and smooth transitions.  
        Next.js with Tailwind makes it easy to design responsive layouts quickly.  
        Start exploring and customize further as per your creativity.
      </p>
    </main>
  );
}
