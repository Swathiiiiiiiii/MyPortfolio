import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, Github, Linkedin, Mail, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@assets/IMG-20251129-WA0024_1764422337452.jpg";

const roles = [
  "Computer Science Engineer",
  "Machine Learning Enthusiast",
  "IEEE MDC Joint Secretary",
  "Blockchain Developer",
  "AI Innovator",
];

export default function HeroSection() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[currentRole];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < role.length) {
            setDisplayText(role.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentRole((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative px-6 pt-20"
    >
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 perspective"
        >
          <div className="relative inline-block" style={{ perspective: "1000px" }}>
            <motion.div
              animate={{
                rotateX: [0, 5, -5, 0],
                rotateY: [0, -10, 10, 0],
                rotateZ: [0, 2, -2, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                transformStyle: "preserve-3d",
              }}
              className="w-40 h-40 md:w-56 md:h-56 relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-amber-500 to-accent rounded-3xl p-1 shadow-2xl" style={{
                boxShadow: "0 20px 60px rgba(12, 76%, 61%, 0.3), 0 0 80px rgba(162, 63%, 41%, 0.2)",
              }}>
                <img
                  src={profilePhoto}
                  alt="A N Swathi"
                  className="w-full h-full rounded-3xl object-cover shadow-lg"
                  style={{
                    boxShadow: "inset 0 0 30px rgba(0,0,0,0.2)",
                  }}
                />
              </div>

              <motion.div
                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 to-accent/30"
                animate={{
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                style={{
                  filter: "blur(15px)",
                  transform: "scale(1.1)",
                }}
              />
            </motion.div>

            <motion.div
              className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-primary/20 via-amber-500/20 to-accent/20 -z-10"
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                filter: "blur(20px)",
              }}
            />

            <motion.div
              className="absolute -inset-8 rounded-3xl bg-gradient-to-r from-primary/10 to-accent/10 -z-20"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                filter: "blur(30px)",
              }}
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
        >
          <span className="bg-gradient-to-r from-primary via-amber-400 to-accent bg-clip-text text-transparent">
            A N Swathi
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="h-12 md:h-14 mb-8"
        >
          <p className="text-xl md:text-2xl text-muted-foreground">
            <span className="text-foreground font-medium">{displayText}</span>
            <span className="animate-pulse text-primary">|</span>
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Pursuing B.E. in Computer Science at SIT with{" "}
          <span className="text-primary font-semibold">9.7 CGPA</span>. 
          Building innovative solutions in AI, Blockchain, and Cybersecurity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <Button
            size="lg"
            onClick={scrollToProjects}
            className="bg-gradient-to-r from-primary to-amber-500 border-0 text-white"
            data-testid="button-view-projects"
          >
            View Projects
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={scrollToContact}
            data-testid="button-contact"
          >
            <Mail className="mr-2 h-4 w-4" />
            Get in Touch
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            data-testid="button-download-resume"
          >
            <a href="/resume.pdf" download="ANSwathi_Resume.pdf">
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex justify-center gap-4"
        >
          <Button
            size="icon"
            variant="ghost"
            asChild
            data-testid="link-github"
          >
            <a
              href="https://github.com/Swathiiiiiiiii"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-5 w-5" />
            </a>
          </Button>
          <Button
            size="icon"
            variant="ghost"
            asChild
            data-testid="link-linkedin"
          >
            <a
              href="https://linkedin.com/in/swathi-gowda-7713b71bb"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </Button>
          <Button
            size="icon"
            variant="ghost"
            asChild
            data-testid="link-email"
          >
            <a href="mailto:swathi.1si22cs001@gmail.com">
              <Mail className="h-5 w-5" />
            </a>
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="h-6 w-6 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}
