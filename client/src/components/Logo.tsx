import { motion } from "framer-motion";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  animated?: boolean;
}

export default function Logo({ size = "md", animated = true }: LogoProps) {
  const sizes = {
    sm: { width: 40, height: 40, fontSize: "text-lg" },
    md: { width: 56, height: 56, fontSize: "text-2xl" },
    lg: { width: 80, height: 80, fontSize: "text-4xl" },
  };

  const { width, height, fontSize } = sizes[size];

  const logoContent = (
    <div
      className="relative flex items-center justify-center rounded-md overflow-visible"
      style={{ width, height }}
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full"
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(262 83% 58%)" />
            <stop offset="50%" stopColor="hsl(280 70% 55%)" />
            <stop offset="100%" stopColor="hsl(187 85% 43%)" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        <polygon
          points="50,8 92,30 92,70 50,92 8,70 8,30"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="2.5"
          filter="url(#glow)"
        />
        
        <path
          d="M30,65 L50,25 L70,65"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="36"
          y1="52"
          x2="64"
          y2="52"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        
        <circle
          cx="50"
          cy="72"
          r="4"
          fill="url(#logoGradient)"
        />
      </svg>
    </div>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        whileHover={{ scale: 1.05 }}
        className="cursor-pointer"
        data-testid="logo"
      >
        {logoContent}
      </motion.div>
    );
  }

  return <div data-testid="logo">{logoContent}</div>;
}
