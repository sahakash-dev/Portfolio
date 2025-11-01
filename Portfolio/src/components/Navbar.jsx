export default function Navbar({ darkMode, setDarkMode }) {
  const navLinks = ["Home", "About", "Projects", "Skills", "Profiles", "Contact"];

  return (
    <nav className="flex justify-between items-center py-4 px-8 bg-white dark:bg-gray-800 shadow-md fixed w-full top-0 z-50">
      <h1 className="text-xl font-bold">MyPortfolio</h1>

      <ul className="hidden md:flex gap-6">
        {navLinks.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className="hover:text-indigo-500 dark:hover:text-indigo-400 transition"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex gap-3">
        {/* Resume */}
        <a
          href="/Akash _Resume.pdf" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition">
          View Resume
        </a>


        {/* Dark/Light toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="border px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          {darkMode ? "Light" : "Dark"}
        </button>
      </div>
    </nav>
  );
}
