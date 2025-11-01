function Projects() {
  const projectList = [
    {
      title: "Portfolio Website",
      description: "A personal portfolio website built with React and TailwindCSS.",
      tech: "React, TailwindCSS",
      github: "https://github.com/sahakash-dev/Portfolio",
      demo: "#",
    },
    {
      title: "Todo App",
      description: "A simple Todo app with state management and localStorage.",
      tech: "React, TailwindCSS, JS",
      github: "https://github.com/sahakash-dev/To-Do-List",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projectList.map((proj, index) => (
          <div
            key={index}
            className="p-6 rounded-xl shadow-lg bg-white dark:bg-gray-800 hover:shadow-2xl hover:scale-105 transition transform duration-300 border border-gray-200 dark:border-gray-700"
          >
            <h3 className="text-2xl font-semibold mb-2 text-indigo-600 dark:text-indigo-400">{proj.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{proj.description}</p>
            <p className="text-sm font-mono mb-4 text-gray-500 dark:text-gray-400">{proj.tech}</p>
            <div className="flex justify-center items-center">
              <a
                href={"https://github.com/sahakash-dev"}
                target="_blank"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition"
              >
                GitHub
              </a>
      
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
