import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-white/5 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center">
        <div className="flex space-x-6 mb-4">
          <a href="https://github.com/Sarthakgupta1608" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-neon-red transition-colors">
            <FaGithub size={24} />
          </a>
          <a href="https://www.linkedin.com/in/sarthak-gupta-engineer/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-neon-red transition-colors">
            <FaLinkedin size={24} />
          </a>
          <a href="mailto:1608sarthak@gmail.com" className="text-gray-500 hover:text-neon-red transition-colors">
            <FaEnvelope size={24} />
          </a>
        </div>
        <p className="text-gray-500 text-sm font-mono tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Sarthak. Built with React.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
