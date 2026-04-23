import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';

const projectsData = [
  {
    id: "exposeit",
    title: "ExposeIt",
    shortDescription: "A citizen-driven platform for India empowering individuals to report, vote on, and rank civic issues by state. Features an automated system that identifies daily top concerns and amplifies them by tagging relevant authorities on public platforms, shifting power back to the people through transparency and accountability.",
    status: "Currently Working",
    image: null
  },
  {
    id: "localmart",
    title: "LocalMart",
    shortDescription: "A high-performance, full-stack e-commerce ecosystem designed to bridge the digital gap for local vendors through a seamless marketplace interface.",
    image: "/ecohub.png",
    techStack: ["Java 17", "Spring Boot", "Spring Security", "PostgreSQL", "React 19", "Tailwind CSS"],
    what: "Provides a centralized digital infrastructure for local small-scale vendors, enabling them to digitize inventory and manage sales without complex overhead while offering consumers a secure purchasing portal.",
    how: "Implements a decoupled Client-Server architecture with a strictly layered backend. Security uses stateless JWT-based authentication with Role-Based Access Control (RBAC) for Customer and Seller workflows. Persistence leverages Spring Data JPA with @Transactional boundaries for ACID compliance. The frontend uses React 19 and Tailwind CSS.",
    workflow: [
      { step: "Client Interaction", details: "Customer submits POST request to /api/cart/checkout." },
      { step: "Security & Routing", details: "JwtAuthenticationFilter validates JWT; CartController verifies ROLE_CUSTOMER." },
      { step: "Business Logic", details: "CartService validates stock availability and deducts inventory." },
      { step: "Data Persistence", details: "OrderRepository saves hierarchy in a @Transactional context; CartItemRepository clears session." },
      { step: "Resolution", details: "Returns HTTP 200 OK; React clears local cart and redirects to Order Success." }
    ],
    githubRepo: "https://github.com/Sarthakgupta1608/E-Commerce_Website", 
    liveLink: ""    
  },
  {
    id: "chess-engine",
    title: "Chess Engine",
    shortDescription: "A robust, Java-based chess platform featuring a custom-built AI opponent and a modern JavaFX graphical user interface.",
    image: "/chess.png",
    techStack: ["Java 17", "JavaFX", "JUnit 5", "Minimax Algorithm", "Alpha-Beta Pruning"],
    what: "Provides a fully functional chess environment that solves the complexity of turn-based logic, legal move validation, and AI decision-making in a competitive setting.",
    how: "The system follows a modular architecture where the GameEngine manages state transitions, and MoveValidator enforces FIDE rules. The AI layer implements a MinimaxStrategy with Alpha-Beta pruning to explore potential move trees, utilizing a material-based BoardEvaluator for state assessment. The UI is decoupled from the logic, communicating via asynchronous tasks.",
    workflow: [
      { step: "Client Interaction", details: "User completes a move on the JavaFX board, triggering UI to signal engine." },
      { step: "Security & Routing", details: "Validates game state and routes AI turn to a background task." },
      { step: "Business Logic", details: "MinimaxStrategy initiates recursive search with Alpha-Beta pruning on cloned boards." },
      { step: "Data Persistence", details: "In-memory Board model persists state continuously." },
      { step: "Resolution", details: "Optimal move returns to UI thread to physically update the board." }
    ],
    githubRepo: "https://github.com/Sarthakgupta1608/chess", 
    liveLink: ""    
  },
  {
    id: "livebid",
    title: "LiveBid",
    shortDescription: "A high-concurrency, real-time bidding platform engineered for low-latency auction updates and distributed state management.",
    image: "/livebid.png",
    techStack: ["Java 17", "Spring Boot", "Spring Security", "PostgreSQL", "Redis", "WebSockets"],
    what: "Addresses the technical challenges of real-time item auctions, specifically focusing on distributed concurrency control, data consistency during high-traffic bursts, and cross-instance event propagation.",
    how: "Built on a distributed Spring Boot architecture. Employs Redisson distributed locks to enforce atomic bidding operations at the database level, preventing race conditions. Real-time updates are handled via a hybrid WebSocket and Redis Pub/Sub model. Security is implemented using a stateless JWT-based OAuth2 flow, with custom interceptors securing the WebSocket handshake.",
    workflow: [
      { step: "Client Interaction", details: "User sends bid payload to /app/bid via STOMP." },
      { step: "Security & Routing", details: "JwtChannelInterceptor validates Bearer JWT." },
      { step: "Business Logic", details: "BidService acquires Redisson lock, validates bid parameters, and verifies auction status." },
      { step: "Data Persistence", details: "Persists new Bid and updates AuctionItem in PostgreSQL." },
      { step: "Resolution", details: "Publishes update to Redis, broadcasting to all subscribers via WebSockets." }
    ],
    githubRepo: "https://github.com/Sarthakgupta1608/Bidding-System", 
    liveLink: ""    
  },
  {
    id: "attendance-website",
    title: "Attendance Website",
    shortDescription: "A high-performance educational management platform engineered to automate bulk data ingestion and streamline hierarchical attendance tracking.",
    image: "/attendance.png",
    techStack: ["Next.js 15", "React 19", "Firebase Firestore", "Firebase Auth", "XLSX.js"],
    what: "Addresses the administrative friction of manual record-keeping in schools by providing a robust pipeline for bulk-importing multi-entity data directly from legacy spreadsheets into a centralized cloud database.",
    how: "Implemented a serverless full-stack architecture utilizing the Next.js App Router. Leveraged Firebase Firestore as a scalable NoSQL document store with a hierarchical sub-collection strategy. Utilizes a controller-service pattern within API routes to decouple client-side data parsing from backend persistence.",
    workflow: [
      { step: "Client Interaction", details: "User uploads .xlsx file; client parses binary stream to JSON using XLSX.js." },
      { step: "Security & Routing", details: "Parsed data is POSTed to the secured /api/excelUpload endpoint." },
      { step: "Business Logic", details: "API handler iterates JSON, dynamically mapping rows to predefined schema and resolving references." },
      { step: "Data Persistence", details: "Executes batch setDoc operations via Firebase SDK to ensure atomicity." },
      { step: "Resolution", details: "Standardized JSON response returned, triggering a UI state update for the admin." }
    ],
    githubRepo: "https://github.com/Sarthakgupta1608/Attendance-System", 
    liveLink: ""    
  }
];

const InteractiveWorkflow = ({ workflow }) => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="flex flex-col gap-2 mt-4">
      {workflow.map((item, index) => (
        <div 
          key={index} 
          className={`border rounded cursor-pointer transition-colors ${activeStep === index ? 'bg-white/5 border-neon-red/50' : 'bg-[#111] border-white/10 hover:bg-white/5'}`}
          onClick={() => setActiveStep(activeStep === index ? -1 : index)}
        >
          <div className="p-4 flex items-center justify-between">
            <span className="font-bold text-white text-sm">
              <span className="text-neon-red mr-3">0{index + 1}.</span>{item.step}
            </span>
            <span className="text-gray-500 font-mono">{activeStep === index ? '-' : '+'}</span>
          </div>
          <AnimatePresence>
            {activeStep === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="p-4 pt-0 text-sm text-gray-300 font-mono leading-relaxed border-t border-white/5 bg-black/20">
                  {item.details}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  return (
    <AnimatePresence>
      {project && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#111] border border-white/10 rounded-lg p-6 md:p-8 shadow-[0_0_40px_rgba(255,0,60,0.15)] overflow-y-auto max-h-[90vh]"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <FaTimes size={24} />
            </button>
            
            <h3 className="text-3xl font-bold text-white mb-2">{project.title}</h3>
            {project.techStack && (
              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((t, i) => (
                  <span key={i} className="text-xs font-mono text-neon-red bg-neon-red/10 px-2 py-1 rounded border border-neon-red/20">
                    {t}
                  </span>
                ))}
              </div>
            )}

            <div className="space-y-6">
              {project.what && (
                <div>
                  <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <span className="text-neon-red">{'//'}</span> What
                  </h4>
                  <p className="text-gray-300 leading-relaxed">{project.what}</p>
                </div>
              )}
              {project.how && (
                <div>
                  <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <span className="text-neon-red">{'//'}</span> How
                  </h4>
                  <p className="text-gray-300 leading-relaxed">{project.how}</p>
                </div>
              )}
              {project.workflow && (
                <div>
                  <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <span className="text-neon-red">{'//'}</span> Workflow
                  </h4>
                  <InteractiveWorkflow workflow={project.workflow} />
                </div>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex gap-4">
              {project.githubRepo && (
                <a 
                  href={project.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-neon-red text-white px-6 py-2 rounded hover:bg-red-600 transition-colors font-medium shadow-[0_0_15px_rgba(255,0,60,0.4)]"
                >
                  <FaGithub /> View Repo
                </a>
              )}
              {project.liveLink && (
                <a 
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-neon-red text-neon-red px-6 py-2 rounded hover:bg-neon-red/10 transition-colors font-medium"
                >
                  <FaExternalLinkAlt /> Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 bg-[#0a0a0a]/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Selected Works</h2>
          <div className="w-20 h-1 bg-neon-red"></div>
        </motion.div>

        <div className="space-y-24">
          {projectsData.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={project.id} className={`flex flex-col md:flex-row items-center gap-10 ${isEven ? '' : 'md:flex-row-reverse'}`}>
                
                {project.image && (
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className={`w-full md:w-3/5 group relative ${project.status ? '' : 'cursor-pointer'}`}
                    onClick={() => !project.status && setSelectedProject(project)}
                  >
                    <div className="absolute inset-0 bg-neon-red opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-lg mix-blend-screen z-10"></div>
                    <div className="overflow-hidden rounded-lg border border-white/10 shadow-[0_0_20px_rgba(255,0,60,0.1)] group-hover:shadow-[0_0_30px_rgba(255,0,60,0.3)] relative bg-[#111]">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 grayscale group-hover:grayscale-0"
                      />
                    </div>
                  </motion.div>
                )}

                <motion.div 
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`w-full ${project.image ? 'md:w-2/5' : ''} flex flex-col ${project.image && isEven ? 'md:items-start text-left' : (!project.image ? 'items-center text-center' : 'md:items-end md:text-right')}`}
                >
                  <h3 className={`text-2xl font-bold text-white mb-4 ${project.status ? '' : 'hover:text-neon-red cursor-pointer'} transition-colors`} onClick={() => !project.status && setSelectedProject(project)}>
                    {project.title}
                  </h3>
                  
                  <div className="bg-[#111] p-6 rounded border border-white/5 shadow-lg mb-6 z-20 relative text-gray-300 w-full">
                    <p>{project.shortDescription}</p>
                  </div>

                  {project.techStack && (
                    <ul className={`flex flex-wrap gap-3 mb-8 font-mono text-xs text-gray-400 ${!project.image ? 'justify-center' : (isEven ? 'justify-start' : 'md:justify-end')}`}>
                      {project.techStack.map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  )}

                  {project.status ? (
                    <div className="flex items-center w-full mt-2">
                      <div className="relative overflow-hidden bg-[#111] border border-neon-red/50 rounded-full h-10 flex items-center justify-center w-full shadow-[0_0_15px_rgba(255,0,60,0.3)]">
                        <motion.div 
                          className="absolute inset-0 bg-neon-red/20"
                          animate={{ x: ["-100%", "100%"] }}
                          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        />
                        <span className="relative z-10 text-neon-red font-mono text-sm tracking-widest uppercase font-bold flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-neon-red animate-pulse"></span>
                          {project.status}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-4">
                      {project.liveLink && (
                        <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-neon-red transition-colors p-2">
                          <FaExternalLinkAlt size={20} />
                        </a>
                      )}
                      {project.githubRepo && (
                        <a href={project.githubRepo} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-neon-red transition-colors p-2">
                          <FaGithub size={22} />
                        </a>
                      )}
                      <button 
                        onClick={() => setSelectedProject(project)}
                        className="ml-2 px-4 py-2 border border-neon-red text-neon-red rounded hover:bg-neon-red hover:text-white transition-colors text-sm font-medium"
                      >
                        Learn More
                      </button>
                    </div>
                  )}
                </motion.div>
                
              </div>
            );
          })}
        </div>
      </div>
      
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default Projects;
