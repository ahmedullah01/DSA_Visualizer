import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Star, GitFork, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const GITHUB_USERNAME = 'ahmedullah';

export default function GitHubTimeline() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    // Fetch GitHub Repos
    const fetchRepos = async () => {
      try {
        const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`);
        if (response.ok) {
          const data = await response.json();
          // Filter out forks and get relevant data
          const filtered = data
            .filter(repo => !repo.fork)
            .map(repo => ({
              id: repo.id,
              name: repo.name,
              description: repo.description,
              topics: repo.topics || [],
              url: repo.html_url,
              stars: repo.stargazers_count,
              language: repo.language,
            }));
          setRepos(filtered.length > 0 ? filtered : getPlaceholderRepos());
        } else {
          setRepos(getPlaceholderRepos());
        }
      } catch (error) {
        console.error("Failed to fetch repos", error);
        setRepos(getPlaceholderRepos());
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  useEffect(() => {
    if (loading || repos.length === 0) return;

    let ctx = gsap.context(() => {
      // Animate the main timeline pipe drawing
      gsap.fromTo(lineRef.current, 
        { height: '0%' },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: true,
          }
        }
      );

      // Animate individual nodes popping in
      const nodes = gsap.utils.toArray('.timeline-node');
      nodes.forEach((node, i) => {
        gsap.fromTo(node,
          { opacity: 0, x: i % 2 === 0 ? -50 : 50, scale: 0.8 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: node,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [loading, repos]);

  return (
    <section ref={containerRef} className="relative w-full min-h-screen bg-dark-bg py-32 px-4 md:px-10 flex flex-col items-center overflow-hidden">
      
      {/* Background elements */}
      <div className="absolute top-1/4 left-0 w-[30vw] h-[30vw] bg-accent-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[30vw] h-[30vw] bg-accent-red/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-24 z-10"
      >
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
          System <span className="text-accent-blue font-light">Architecture</span>
        </h2>
        <p className="text-white/40 font-mono tracking-widest text-sm uppercase">Neural Link Data / Repositories</p>
      </motion.div>

      <div className="relative w-full max-w-5xl mx-auto">
        {/* Animated Vertical Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-dark-surface z-0 hidden md:block">
          <div ref={lineRef} className="w-full bg-gradient-to-b from-accent-blue via-accent-red to-accent-blue opacity-80 shadow-[0_0_15px_rgba(56,189,248,0.5)] origin-top"></div>
        </div>

        {loading ? (
          <div className="text-center text-accent-blue animate-pulse font-mono tracking-widest">Integrating Data Streams...</div>
        ) : (
          <div className="relative z-10 space-y-16 md:space-y-32">
            {repos.map((repo, idx) => (
              <div key={repo.id} className={`timeline-node flex flex-col md:flex-row items-center w-full ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
                
                {/* Center dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-dark-bg border-4 border-accent-blue z-20 items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.6)]">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>

                {/* Card Content */}
                <div className={`w-full md:w-5/12 ${idx % 2 === 0 ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                  <motion.a 
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive block group glass p-6 md:p-8 rounded-2xl hover:bg-dark-surface/80 transition-all duration-500 relative overflow-hidden"
                    whileHover={{ 
                      scale: 1.02, 
                      y: -5,
                      boxShadow: '0 20px 40px -10px rgba(225,29,72,0.15)' 
                    }}
                  >
                    {/* Hover Glow Effect */}
                    <div className="absolute -inset-10 bg-gradient-to-r from-accent-blue/0 via-accent-blue/10 to-accent-red/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10 translate-x-[-100%] group-hover:translate-x-[100%]" />
                    
                    <div className={`flex items-center gap-3 mb-4 ${idx % 2 === 0 ? 'md:justify-end' : 'justify-start'}`}>
                      <Github className="text-accent-blue w-6 h-6" />
                      <h3 className="text-2xl font-bold text-white group-hover:text-accent-blue transition-colors">{repo.name}</h3>
                      <ExternalLink className="w-4 h-4 text-white/30 group-hover:text-white/80 opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0" />
                    </div>
                    
                    <p className="text-white/60 mb-6 text-sm leading-relaxed line-clamp-3">
                      {repo.description || 'No neural data description available for this cluster.'}
                    </p>
                    
                    <div className={`flex flex-wrap items-center gap-3 ${idx % 2 === 0 ? 'md:justify-end' : 'justify-start'} mb-4`}>
                      {repo.language && (
                        <span className="text-xs font-mono px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white/80">
                          {repo.language}
                        </span>
                      )}
                      <div className="flex items-center gap-1 text-white/50 text-xs">
                        <Star className="w-3 h-3" /> {repo.stars}
                      </div>
                    </div>

                    <div className={`flex flex-wrap gap-2 ${idx % 2 === 0 ? 'md:justify-end' : 'justify-start'}`}>
                      {repo.topics.slice(0, 3).map(topic => (
                        <span key={topic} className="text-[10px] uppercase tracking-wider text-accent-red bg-accent-red/10 px-2 py-1 rounded">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </motion.a>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// Fallback data if API fails or rate limits
function getPlaceholderRepos() {
  return [
    {
      id: 1, name: 'cyber-interface', description: 'Advanced neural interface built with React and Three.js.', url: '#', stars: 124, language: 'TypeScript', topics: ['react', 'threejs', '3d']
    },
    {
      id: 2, name: 'quantum-core', description: 'High-performance computing core simulating quantum states in browser.', url: '#', stars: 89, language: 'Rust', topics: ['wasm', 'rust', 'computing']
    },
    {
      id: 3, name: 'neon-sys', description: 'Cyberpunk styled UI component library for modern web applications.', url: '#', stars: 256, language: 'CSS', topics: ['ui', 'tailwind', 'design']
    },
    {
      id: 4, name: 'matrix-protocol', description: 'Secure encrypted communication protocol implementation.', url: '#', stars: 42, language: 'Go', topics: ['security', 'networking']
    }
  ];
}
