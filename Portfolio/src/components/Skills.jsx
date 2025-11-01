function Skills() {
  const skills = ["JavaScript", "React", "TailwindCSS", "Node.js", "Java", "DSA", "HTML & CSS"];

  return (
    <section id="skills" className="py-20 px-6 bg-white dark:bg-gray-900">
      <h2 className="text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
        Skills
      </h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-5 py-2 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-full font-semibold shadow-md hover:scale-105 hover:shadow-xl transition duration-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
export default Skills;
