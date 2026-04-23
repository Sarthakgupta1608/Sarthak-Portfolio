import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-neon-red font-mono mb-4 text-sm tracking-widest">WHAT'S NEXT?</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Get In Touch</h2>
          <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
            Have a question or want to work together? My inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="mailto:1608sarthak@gmail.com" 
              className="flex items-center gap-3 px-8 py-4 bg-[#111] border border-white/10 rounded-lg hover:border-neon-red hover:shadow-[0_0_15px_rgba(255,0,60,0.2)] transition-all group w-full sm:w-auto justify-center"
            >
              <FaEnvelope className="text-gray-400 group-hover:text-neon-red text-xl" />
              <span className="text-gray-300 group-hover:text-white font-medium">Say Hello</span>
            </a>
            
            <a 
              href="https://www.linkedin.com/in/sarthak-gupta-engineer/" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-[#111] border border-white/10 rounded-lg hover:border-neon-red hover:shadow-[0_0_15px_rgba(255,0,60,0.2)] transition-all group w-full sm:w-auto justify-center"
            >
              <FaLinkedin className="text-gray-400 group-hover:text-neon-red text-xl" />
              <span className="text-gray-300 group-hover:text-white font-medium">LinkedIn</span>
            </a>
            
            <a 
              href="https://github.com/Sarthakgupta1608" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-[#111] border border-white/10 rounded-lg hover:border-neon-red hover:shadow-[0_0_15px_rgba(255,0,60,0.2)] transition-all group w-full sm:w-auto justify-center"
            >
              <FaGithub className="text-gray-400 group-hover:text-neon-red text-xl" />
              <span className="text-gray-300 group-hover:text-white font-medium">GitHub</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
