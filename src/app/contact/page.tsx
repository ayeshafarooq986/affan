export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-yellow-50 to-yellow-200 px-10">
      {/* Square Image with shadow & scale effect */}
      <img
        src="/img.jpg"
        alt="Contact"
        width={300}
        height={300}
        className="rounded-lg shadow-2xl border-4 border-yellow-600 mb-8 hover:scale-105 transition"
      />
      <h1 className="text-5xl font-bold text-yellow-800 drop-shadow-md">Contact Page</h1>
      <p className="mt-6 text-md md:text-lg text-gray-900 text-center max-w-lg leading-7">
        Need help or want to collaborate?  
        We are just one message away.  
        Share your feedback, ask questions, or suggest new ideas.  
        Let’s connect and make things better together.
      </p>
    </div>
  );
}
