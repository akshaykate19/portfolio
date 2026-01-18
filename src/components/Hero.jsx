import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { SiHtml5, SiCss3, SiJavascript, SiReact } from "react-icons/si";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-6 pt-28
      bg-gradient-to-br from-[#0f0f1a] via-[#0b0b14] to-black"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

        {/* ================= PROFILE IMAGE ================= */}
        <div className="flex justify-center relative order-first md:order-last mb-10 md:mb-0">
          {/* Glow */}
          <div className="absolute w-60 h-60 sm:w-72 sm:h-72 rounded-full
            bg-gradient-to-tr from-indigo-500 to-purple-600 blur-3xl opacity-30" />

          {/* Image */}
          <div className="relative z-10 w-44 h-44 sm:w-56 sm:h-56 md:w-72 md:h-72
            rounded-full overflow-hidden border-4 border-indigo-500/40 shadow-2xl">
            <img
              src="/profile.jpg"
              alt="Akshay Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* ================= LEFT CONTENT ================= */}
        <div className="text-center md:text-left">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1 mb-6
            rounded-full bg-white/10 border border-white/20 text-sm text-gray-200">
            🚀 Full Stack Web Developer
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
            Full-Stack{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
              Web Developer
            </span>
            <br className="hidden sm:block" />
            Building Scalable Web Applications
          </h1>

          {/* Description */}
          <p className="mt-6 text-gray-300 max-w-xl mx-auto md:mx-0">
            Full-Stack Web Developer focused on creating high-quality,
            scalable web applications using modern technologies.
          </p>

          {/* ================= TECH STACK ================= */}
          <div className="flex justify-center md:justify-start gap-6 mt-6 text-3xl text-gray-400">
            <SiHtml5 className="hover:text-orange-500 hover:scale-110 transition" />
            <SiCss3 className="hover:text-blue-500 hover:scale-110 transition" />
            <SiJavascript className="hover:text-yellow-400 hover:scale-110 transition" />
            <SiReact className="hover:text-cyan-400 hover:scale-110 transition" />
          </div>

          {/* ================= BUTTONS (FIXED) ================= */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4
            items-center md:items-start md:justify-start">

            {/* View Projects */}
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-3 rounded-full
              bg-indigo-600 hover:bg-indigo-700 transition
              font-medium text-white shadow-lg text-center"
            >
              View Projects →
            </a>

            {/* Resume */}
            <a
              href="/Akshay_Kate_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3 rounded-full
              border border-white/30 hover:border-indigo-400
              hover:bg-white/5 transition font-medium text-white
              flex items-center justify-center gap-2 shadow-md"
            >
              <FaDownload className="text-sm" />
              Resume
            </a>
          </div>

          {/* ================= SOCIAL ICONS ================= */}
          <div className="mt-10 flex justify-center md:justify-start gap-6">

            {/* GitHub */}
            <a
              href="https://github.com/akshaykate19"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-12 h-12 flex items-center justify-center
              rounded-full bg-white/10 backdrop-blur-md border border-white/20
              hover:border-indigo-400 hover:-translate-y-1
              transition-all duration-300"
            >
              <FaGithub className="text-xl text-gray-300 group-hover:text-white transition" />
              <span className="absolute inset-0 rounded-full
                bg-gradient-to-tr from-indigo-500 to-purple-600
                opacity-0 group-hover:opacity-30 blur-md transition" />
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-12 h-12 flex items-center justify-center
              rounded-full bg-white/10 backdrop-blur-md border border-white/20
              hover:border-sky-400 hover:-translate-y-1
              transition-all duration-300"
            >
              <FaLinkedin className="text-xl text-gray-300 group-hover:text-white transition" />
              <span className="absolute inset-0 rounded-full
                bg-gradient-to-tr from-sky-400 to-blue-600
                opacity-0 group-hover:opacity-30 blur-md transition" />
            </a>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
