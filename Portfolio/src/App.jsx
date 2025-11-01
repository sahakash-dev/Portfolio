import { useState, useEffect } from "react";
// note: project logo imports removed because not used at top-level App; keep SVGs in `src/assets` for components that need them
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import CodingProfiles from "./components/CodingProfiles";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import About from "./components/About";

export default function App() {
	// initialize darkMode from localStorage or system preference
	// Contract:
	// - Input: none (reads localStorage key 'darkMode' or system preference)
	// - Output: boolean `darkMode` state and `setDarkMode` toggler
	// - Side-effect: writes JSON to localStorage('darkMode') and toggles `document.documentElement.classList`
	// Note: tailwind.config.js uses `darkMode: 'class'`, so the `dark` class on <html> enables Tailwind dark utilities.
	const [darkMode, setDarkMode] = useState(() => {
		try {
			const saved = localStorage.getItem("darkMode");
			if (saved !== null) return JSON.parse(saved);
			return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
		} catch {
			return false;
		}
	});

	useEffect(() => {
			try {
				// Keep a data-theme attribute for any non-Tailwind theming hooks
				if (darkMode) {
					document.documentElement.classList.add("dark");
					document.documentElement.setAttribute("data-theme", "dark");
				} else {
					document.documentElement.classList.remove("dark");
					document.documentElement.setAttribute("data-theme", "light");
				}
				// Persist preference
				localStorage.setItem("darkMode", JSON.stringify(darkMode));
			} catch {
				// intentionally silent on errors interacting with localStorage
			}
	}, [darkMode]);

	return (
		// top-level: smooth scrolling, theme-aware background and text
		<div className="scroll-smooth bg-white dark:bg-gray-900 text-black dark:text-white transition-colors duration-300 min-h-screen">
				{/* Skip link for keyboard users (Tailwind `sr-only` used) */}
			<a
				href="#main-content"
				className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-white dark:bg-gray-800 text-black dark:text-white p-2 rounded z-50"
			>
				Skip to content
			</a>

			<header role="banner">
				<Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
			</header>

			{/* Main content container: sections below use explicit ids for in-page anchors */}
			<main id="main-content" role="main" className="max-w-5xl mx-auto px-4 py-8">
				<section id="home" aria-label="Home" className="py-8">
					<Hero />
				</section>

				<section id="about" aria-label="About" className="py-8">
					<About />
				</section>

				<section id="projects" aria-label="Projects" className="py-8">
					<Projects />
				</section>

				<section id="skills" aria-label="Skills" className="py-8">
					<Skills />
				</section>

				<section id="profiles" aria-label="Coding Profiles" className="py-8">
					<CodingProfiles />
				</section>

				<section id="contact" aria-label="Contact" className="py-8">
					<Contact />
				</section>

			</main>

			<footer role="contentinfo" className="mt-8">
				<Footer />
			</footer>
		</div>
	);
}
