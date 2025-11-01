export default function Hero() {
  return (
    <section className="flex flex-col justify-center items-center h-screen text-center">
      <h1 className="text-5xl font-bold mb-4">Hi, I’m <span className="text-blue-500">Akash</span></h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
        A passionate web developer building modern websites with React and TailwindCSS.
      </p>
      <div className="flex gap-4 mt-6">
        <a href="#projects" className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">View Projects</a>
        <a href="#contact" className="px-6 py-2 border border-blue-500 text-blue-500 dark:text-blue-400 rounded hover:bg-blue-100 dark:hover:bg-gray-700 transition">Contact Me</a>
      </div>
    </section>
  );
}
