import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import Project1 from "../assets/project1.png";
import Project2 from "../assets/project2.png";
import Project3 from "../assets/project3.png";

export default function Projects() {
  const projects = [
    {
      title: "ISP - Provider",
      description:
        "ISP Provider website where users can manage subscriptions and services. Built with HTML, CSS, JavaScript, and Bootstrap for a responsive design",
      tech: ["Html", "Css", "JavaScript", "Bootstrap"],
      image: Project1,
      live: "https://akshaykate19.github.io/ISP/",
      github: "https://github.com/akshaykate19/ISP",
    },
    {
      title: "Zomato Clone",
      description:
        "Social app with posts, likes, comments and real-time interactions.",
      tech: ["Html", "Css", "Bootstrap", "JavaScript"],
      image: Project2,
      live: "#",
      github: "#",
    },
    {
      title: "Flipkart Clone",
      description:
        "Personal developer portfolio with animations and modern UI.",
      tech: ["Html", "Css", "Bootstrap",],
      image: Project3,
      live: "#",
      github: "#",
    },
  ];

  return (
    <section id="projects" className="py-28 max-w-7xl mx-auto px-6">
      <h3 className="text-3xl font-bold mb-14">Projects</h3>

      <div className="grid md:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative group rounded-2xl overflow-hidden
                       bg-white/5 backdrop-blur-xl
                       border border-white/10
                       shadow-[0_0_40px_rgba(99,102,241,0.15)]
                       hover:shadow-[0_0_70px_rgba(99,102,241,0.35)]
                       transition-all"
          >
            {/* PROJECT INDEX */}
            <span className="absolute top-4 right-4 text-6xl font-bold text-white/5">
              {String(index + 1).padStart(2, "0")}
            </span>

            {/* IMAGE */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover scale-105
                           group-hover:scale-110 transition duration-700"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-br
                              from-indigo-600/70 to-purple-600/70
                              opacity-0 group-hover:opacity-100
                              flex items-center justify-center gap-6
                              transition">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-full bg-white text-black
                             hover:scale-110 transition"
                >
                  <FaExternalLinkAlt />
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-full bg-white text-black
                             hover:scale-110 transition"
                >
                  <FaGithub />
                </a>
              </div>
            </div>

            {/* CONTENT */}
            <div className="p-6">
              <h4 className="text-xl font-semibold tracking-wide mb-2">
                {project.title}
              </h4>

              <p className="text-sm text-white/70 leading-relaxed mb-5">
                {project.description}
              </p>

              {/* TECH STACK */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs rounded-full
                               bg-indigo-500/10 text-indigo-300
                               border border-indigo-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
