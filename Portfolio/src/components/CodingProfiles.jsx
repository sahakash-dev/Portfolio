function CodingProfiles() {
  return (
    <section id="profiles" className="py-20 px-6 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
        Coding Profiles
      </h2>
      <div className="flex flex-col md:flex-row justify-center items-center gap-8">
        {/* GitHub */}
        <a
          href="https://github.com/sahakash-dev"
          target="_blank"
          className="w-72 p-6 rounded-xl shadow-lg bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg hover:scale-105 transition duration-300"
        >
          <h3 className="text-xl font-bold mb-3 text-center">GitHub</h3>
          <img
            src="https://github-readme-stats.vercel.app/api?username=sahakash-dev&show_icons=true&theme=radical"
            alt="GitHub Stats"
            className="rounded-lg"
          />
        </a>

        {/* LeetCode */}
        <a
          href="https://leetcode.com/u/sah09321/"
          target="_blank"
          className="w-72 p-6 rounded-xl shadow-lg bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg hover:scale-105 transition duration-300"
        >
          <h3 className="text-xl font-bold mb-3 text-center">LeetCode</h3>
          <img
            src="https://leetcard.jacoblin.cool/sah09321?theme=dark"
            alt="LeetCode Stats"
            className="rounded-lg"
          />
        </a>
      </div>
    </section>
  );
}
export default CodingProfiles;
