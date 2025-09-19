const AboutPage = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-green-50 to-green-200 flex flex-col items-center justify-center p-12">
      {/* Rounded-xl Image with ring effect */}
      <img
        src="/img.jpg"
        alt="About"
        width={300}
        height={300}
        className="rounded-xl ring-8 ring-green-400 shadow-2xl mb-8 hover:rotate-6 transition"
      />
      <h2 className="text-5xl font-extrabold text-green-800">About Our Work</h2>
      <p className="mt-6 text-base md:text-lg text-gray-700 max-w-xl text-center leading-relaxed">
        We believe in creating projects that inspire and solve real-world problems.  
        This page introduces our mission, approach, and the principles we follow.  
        Every project is a chance to learn, grow, and innovate together.
      </p>
    </section>
  );
};

export default AboutPage;
