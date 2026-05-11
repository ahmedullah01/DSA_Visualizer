export const theme = {
  colors: {
    background: '#060816',
    surface: '#0B1120',
    surfaceLighter: '#151C2C',
    primary: '#22D3EE', // Cyan
    secondary: '#A78BFA', // Purple
    accent: '#3B82F6', // Blue
    success: '#10B981', // Emerald
    warning: '#F59E0B', // Amber
    danger: '#EF4444', // Red
    text: {
      primary: '#F8FAFC',
      secondary: '#94A3B8',
      muted: '#64748B'
    }
  },
  glass: {
    panel: 'bg-[#0B1120]/40 backdrop-blur-2xl border border-white/5',
    button: 'bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 transition-all duration-300',
    input: 'bg-black/20 border border-white/10 focus:border-cyan-500/50 backdrop-blur-md'
  },
  shadows: {
    premium: 'shadow-[0_8px_32px_rgba(0,0,0,0.5)]',
    cyanGlow: 'shadow-[0_0_20px_rgba(34,211,238,0.2)]',
    purpleGlow: 'shadow-[0_0_20px_rgba(167,139,250,0.2)]'
  },
  animations: {
    spring: {
      type: 'spring',
      stiffness: 300,
      damping: 25,
      mass: 0.5
    },
    hover: {
      y: -4,
      scale: 1.02,
      transition: { duration: 0.2 }
    }
  }
};
