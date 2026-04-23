import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { motion } from 'framer-motion';
import { SiLeetcode, SiCodeforces } from 'react-icons/si';

const educationData = [
  {
    degree: 'B.E. Computer Science',
    institution: 'Chandigarh University, Mohali',
    duration: 'Aug 2023 - May 2027',
    score: 'CGPA: 8.26',
  },
  {
    degree: 'Class XII (CBSE)',
    institution: 'M.D. Sr. Sec. School, Karnal',
    duration: 'Apr 2022 - Mar 2023',
    score: '70.4%',
  },
  {
    degree: 'Class X (CBSE)',
    institution: 'The Century School, Karnal',
    duration: 'Apr 2020 - Apr 2021',
    score: '85.0%',
  },
];

const cpProfiles = [
  {
    name: 'LeetCode',
    icon: SiLeetcode,
    color: '#FFA116',
    link: 'https://leetcode.com/u/1608sarthak/',
    stats: 'Rating: 1525'
  },
  {
    name: 'Codeforces',
    icon: SiCodeforces,
    color: '#1F8ACB',
    link: 'https://codeforces.com/profile/Sarthak1608',
    stats: 'Rating: 1212'
  }
];

const Education = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  return (
    <section id="education" className="relative py-32 bg-black/40 backdrop-blur-sm overflow-hidden">
      {init && (
        <Particles
          id="education-particles"
          options={{
            fullScreen: { enable: false },
            background: { color: { value: "transparent" } },
            fpsLimit: 120,
            particles: {
              color: { value: "#ffffff" },
              links: { color: "#ffffff", distance: 150, enable: true, opacity: 0.15, width: 1 },
              move: { enable: true, speed: 0.8, direction: "none", random: false, straight: false, outModes: { default: "bounce" } },
              number: { density: { enable: true, area: 800 }, value: 30 },
              opacity: { value: 0.3 },
              shape: { type: "circle" },
              size: { value: { min: 1, max: 2 } },
            },
            detectRetina: true,
          }}
          className="absolute inset-0 z-0 pointer-events-none"
        />
      )}

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="flex flex-col items-center mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Academic Record</h2>
            <div className="w-24 h-1 bg-neon-red"></div>
          </div>
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
            {educationData.map((item, index) => (
              <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-[#0a0a0a] bg-neon-red shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(255,0,60,0.8)] z-10 text-white ml-[14px] md:ml-0"></div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 rounded-lg border border-white/5 bg-[#111]/80 backdrop-blur-md shadow-xl hover:border-white/10 transition-colors">
                  <div className="flex flex-col mb-3">
                    <div className="font-bold text-white text-lg md:text-xl">{item.degree}</div>
                    <time className="font-mono text-sm text-neon-red mt-1">{item.duration}</time>
                  </div>
                  <div className="text-base text-gray-400 mb-4">{item.institution}</div>
                  <div className="text-sm font-medium text-gray-300 inline-block px-3 py-1 bg-white/5 rounded-full border border-white/5">{item.score}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex flex-col items-center mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Coding Profiles</h2>
            <div className="w-24 h-1 bg-neon-red"></div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
            {cpProfiles.map((profile, index) => {
              const Icon = profile.icon;
              return (
                <a 
                  key={index}
                  href={profile.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-8 bg-[#111]/80 backdrop-blur-md rounded-xl border border-white/5 hover:-translate-y-2 transition-all duration-300 group w-full sm:w-64"
                  style={{ borderTopColor: profile.color, borderTopWidth: '3px' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 10px 30px ${profile.color}20`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div className="mb-5">
                    <Icon className="text-6xl text-gray-400 group-hover:scale-110 transition-transform" 
                      onMouseEnter={(e) => e.currentTarget.style.color = profile.color}
                      onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-white mb-3">{profile.name}</h3>
                    <p className="text-sm font-mono text-gray-300 inline-block px-4 py-1.5 bg-white/5 border border-white/5 rounded-full">{profile.stats}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Education;
