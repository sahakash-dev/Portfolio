function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-white dark:bg-gray-900">
      <h2 className="text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
        Contact Me
      </h2>
      <form className="max-w-lg mx-auto flex flex-col gap-5">
        <input type="text" placeholder="Your Name"
          className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
        <input type="email" placeholder="Your Email"
          className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-indigo-500" />
        <textarea rows="5" placeholder="Your Message"
          className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-indigo-500">
        </textarea>
        <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:opacity-90 transition duration-300">
          Send Message
        </button>
      </form>
    </section>
  );
}
export default Contact;
