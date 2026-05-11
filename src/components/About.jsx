import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Disc } from 'lucide-react';

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    icon: <Github className="w-8 h-8" />,
    url: "https://github.com/ahmedullah",
    color: "group-hover:text-accent-blue",
    glow: "group-hover:shadow-[0_0_30px_rgba(56,189,248,0.5)] bg-accent-blue/10"
  },
  {
    name: "LinkedIn",
    icon: <Linkedin className="w-8 h-8" />,
    url: "https://linkedin.com/in/ahmedullah",
    color: "group-hover:text-[#0A66C2]",
    glow: "group-hover:shadow-[0_0_30px_rgba(10,102,194,0.5)] bg-[#0A66C2]/10"
  },
  {
    name: "Discord",
    icon: <Disc className="w-8 h-8" />, // Using Disc as placeholder for Discord
    url: "#",
    color: "group-hover:text-[#5865F2]",
    glow: "group-hover:shadow-[0_0_30px_rgba(88,101,242,0.5)] bg-[#5865F2]/10"
  },
  {
    name: "Email",
    icon: <Mail className="w-8 h-8" />,
    url: "mailto:hello@example.com",
    color: "group-hover:text-accent-red",
    glow: "group-hover:shadow-[0_0_30px_rgba(225,29,72,0.5)] bg-accent-red/10"
  }
];

export default function About() {
  return (
    <section className="relative w-full min-h-screen bg-dark-bg py-32 px-4 flex flex-col items-center justify-center overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-accent-blue/5 rounded-full blur-[150px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20 z-10"
      >
        <h2 className="text-5xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter">
          Establish <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-red">Uplink</span>
        </h2>
        <p className="text-white/50 max-w-xl mx-auto font-mono text-sm leading-relaxed">
          The system is ready for data transmission. Initialize communication protocols through the secure channels below.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10 z-10 w-full max-w-5xl">
        {SOCIAL_LINKS.map((link, idx) => (
          <motion.a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive group relative"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1, ease: "backOut" }}
            whileHover={{ y: -10 }}
          >
            <div className={`
              glass rounded-3xl p-8 flex flex-col items-center justify-center gap-4
              transition-all duration-500 relative overflow-hidden h-48 md:h-64
              ${link.glow}
            `}>
              {/* Outer stroke animation on hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 rounded-3xl transition-colors duration-500" />
              
              <div className={`text-white transition-colors duration-300 ${link.color}`}>
                {link.icon}
              </div>
              
              <span className="font-mono tracking-widest text-sm text-white/50 group-hover:text-white transition-colors duration-300 uppercase">
                {link.name}
              </span>

              {/* Scanline effect on hover */}
              <div className="absolute inset-0 h-[2px] w-full bg-white/20 -translate-y-[100%] group-hover:animate-[scan_2s_ease-in-out_infinite]" />
            </div>
          </motion.a>
        ))}
      </div>

    </section>
  );
}
