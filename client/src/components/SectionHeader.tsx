import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  gradient?: boolean;
}

export default function SectionHeader({
  title,
  subtitle,
  gradient = true,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="text-center mb-16 relative"
    >
      <div className="pointer-events-none absolute -inset-x-10 -top-6 h-16 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_60%)]" />
      <h2
        className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-balance ${
          gradient
            ? "bg-gradient-to-r from-primary via-amber-400 to-accent bg-clip-text text-transparent"
            : ""
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
