function About() {
  return (
    <section id="about" className="py-20 px-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Profile Image */}
        <img
          src="/vite.svg"
          alt="Profile"
          className="rounded-full w-56 h-56 object-cover border-4 border-indigo-500 shadow-lg dark:border-indigo-400"
        />

        {/* About Text */}
        <div className="text-center md:text-left">
          <h2 className="text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
            About Me
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            Hi! I’m <span className="font-semibold">Akash Sah</span>, a passionate web developer who loves building modern, responsive web apps using <span className="font-bold">React</span> and <span className="font-bold">TailwindCSS</span>.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            I also enjoy solving algorithm challenges on LeetCode and collaborating on open-source projects on GitHub. My goal is to create user-friendly digital products that make a real difference.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
