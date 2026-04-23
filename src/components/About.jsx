import { motion } from 'framer-motion';
import { FaJava, FaDatabase, FaGitAlt } from 'react-icons/fa';
import { SiSpringboot, SiPostman } from 'react-icons/si';

const techStack = [
  { name: 'Java', icon: FaJava, color: '#007396' },
  { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
  { name: 'SQL', icon: FaDatabase, color: '#336791' },
  { name: 'Git & GitHub', icon: FaGitAlt, color: '#F05032' },
  { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a]/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">About Me</h2>
          <div className="w-20 h-1 bg-neon-red"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-gray-300 leading-relaxed text-lg mb-8">
              I’m a backend-focused developer passionate about building scalable systems using Java and Spring Boot. From designing microservice architectures to implementing real-world features like role-based access control and analytics engines, I focus on writing clean, efficient, and production-ready code. I enjoy solving complex problems, thinking in systems, and turning ideas into functional products. Currently, I’m expanding my expertise in backend engineering while actively building projects that reflect real-world use cases and product thinking.
            </p>
            <a 
              href="/resume.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-neon-red/10 border border-neon-red text-neon-red font-medium rounded hover:bg-neon-red hover:text-white transition-colors uppercase text-sm tracking-wide"
            >
              Download Resume
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6"
          >
            {techStack.map((tech, index) => {
              const Icon = tech.icon;
              return (
                <div 
                  key={index} 
                  className="flex flex-col items-center justify-center p-4 bg-[#111] rounded-lg border border-white/5 hover:border-white/20 transition-all group relative overflow-hidden"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = tech.color;
                    e.currentTarget.style.boxShadow = `0 0 15px ${tech.color}40`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <Icon 
                    className="text-4xl mb-2 text-gray-500 group-hover:scale-110 transition-transform duration-300" 
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = tech.color;
                      e.currentTarget.style.filter = `drop-shadow(0 0 8px ${tech.color})`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#6b7280';
                      e.currentTarget.style.filter = 'none';
                    }}
                  />
                  <span className="text-xs text-gray-400 group-hover:text-gray-200 transition-colors font-medium text-center">
                    {tech.name}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
