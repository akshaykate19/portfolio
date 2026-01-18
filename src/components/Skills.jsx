import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaReact,
  FaGitAlt,
} from "react-icons/fa";
import { SiJavascript, SiMysql, SiGithub } from "react-icons/si";

const skills = [
  {
    name: "HTML5",
    icon: <FaHtml5 className="text-orange-500 text-3xl" />,
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt className="text-blue-500 text-3xl" />,
  },
  {
    name: "JavaScript (ES6+)",
    icon: <SiJavascript className="text-yellow-400 text-3xl" />,
  },
  {
    name: "Bootstrap 5",
    icon: <FaBootstrap className="text-purple-500 text-3xl" />,
  },
  {
    name: "React.js",
    icon: <FaReact className="text-cyan-400 text-3xl" />,
  },
  {
    name: "SQL",
    icon: <SiMysql className="text-sky-400 text-3xl" />,
  },
  {
    name: "Git & GitHub",
    icon: <FaGitAlt className="text-red-400 text-3xl" />,
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            My <span className="text-indigo-400">Skills</span>
          </h2>
          <p className="text-gray-400 mt-3 text-sm md:text-base">
            Technologies I use to build fast & scalable web applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-2xl p-6
              hover:bg-white/10 hover:border-indigo-500/50 transition duration-300"
            >
              <div className="flex items-center gap-4">
                
                {/* Icon */}
                <div className="p-3 rounded-xl bg-black/40">
                  {skill.icon}
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-white font-semibold text-lg">
                    {skill.name}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Professional experience
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
