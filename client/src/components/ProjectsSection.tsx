import { motion } from "framer-motion";
import { ExternalLink, Github, Shield, Ambulance, Bug, Leaf, Brain, Database, Lock, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import SectionHeader from "./SectionHeader";

const projects = [
  {
    title: "Secured Evidence Chain",
    description:
      "A blockchain-based system ensuring integrity and authenticity of digital evidence with encryption and access controls. Creates an immutable ledger for secure and tamper-proof tracking.",
    icon: Shield,
    tech: ["Blockchain", "Encryption", "Access Control", "Web3"],
    github: "#",
    gradient: "from-primary to-rose-500",
    date: "Oct 2024",
  },
  {
    title: "AI Ambulance Booking",
    description:
      "AI-powered emergency response system that predicts case severity and optimizes nearest ambulance dispatch using real-time data, location tracking, and ML classification.",
    icon: Ambulance,
    tech: ["Machine Learning", "Real-time Data", "Location API", "Flask"],
    github: "#",
    gradient: "from-red-500 to-orange-500",
    date: "Nov 2024",
  },
  {
    title: "Cyber Attack Prediction",
    description:
      "ML model using Random Forest to predict cyber attacks and assess severity. Features action recommendation system for security measures with real-time Flask deployment.",
    icon: Bug,
    tech: ["Random Forest", "Flask", "Scikit-learn", "Security"],
    github: "#",
    gradient: "from-accent to-teal-600",
    date: "Sep 2024",
  },
  {
    title: "Plant Disease Detection",
    description:
      "Deep learning model using TensorFlow to detect plant diseases from leaf images. Features a Streamlit web app for user-friendly real-time disease detection.",
    icon: Leaf,
    tech: ["TensorFlow", "Deep Learning", "Streamlit", "Computer Vision"],
    github: "#",
    gradient: "from-emerald-500 to-green-600",
    date: "Oct 2024",
  },
  {
    title: "Smart Traffic Management",
    description:
      "Computer vision-based traffic analysis system using YOLO for vehicle detection and counting. Implements adaptive signal control based on real-time traffic density.",
    icon: Brain,
    tech: ["YOLO", "OpenCV", "Python", "Computer Vision"],
    github: "#",
    gradient: "from-amber-500 to-orange-500",
    date: "Aug 2024",
  },
  {
    title: "Student Performance Predictor",
    description:
      "Machine learning model to predict student academic performance using historical data. Features data visualization dashboard with Pandas and Matplotlib.",
    icon: Database,
    tech: ["Pandas", "Scikit-learn", "Matplotlib", "Flask"],
    github: "#",
    gradient: "from-yellow-500 to-amber-600",
    date: "July 2024",
  },
  {
    title: "Secure File Encryption Tool",
    description:
      "Desktop application for secure file encryption using AES-256. Features password-protected encryption with key derivation and secure file handling.",
    icon: Lock,
    tech: ["Python", "Cryptography", "AES-256", "Tkinter"],
    github: "#",
    gradient: "from-slate-600 to-zinc-700",
    date: "June 2024",
  },
  {
    title: "Real-time Sentiment Analyzer",
    description:
      "NLP-based sentiment analysis tool that analyzes text and social media data in real-time. Uses BERT for accurate sentiment classification.",
    icon: Zap,
    tech: ["NLP", "BERT", "Transformers", "Streamlit"],
    github: "#",
    gradient: "from-pink-500 to-rose-600",
    date: "May 2024",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-24 px-6 relative"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.1),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(45,212,191,0.14),_transparent_60%)]" />
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="Featured Projects"
          subtitle="Innovative solutions in AI, Blockchain, and Cybersecurity"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group"
            >
              <Card
                className="group p-6 h-full border border-border/60 bg-card/80 backdrop-blur-2xl hover:border-primary/40 hover:shadow-[0_0_45px_rgba(56,189,248,0.25)] hover:-translate-y-1 transition-all duration-300"
                data-testid={`card-project-${index}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`p-3 rounded-md bg-gradient-to-br ${project.gradient} opacity-90`}
                  >
                    <project.icon className="h-6 w-6 text-white" />
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {project.date}
                  </Badge>
                </div>

                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="secondary"
                      className="text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3 mt-auto">
                  <Button
                    size="sm"
                    variant="outline"
                    asChild
                    data-testid={`button-project-github-${index}`}
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4 mr-2" />
                      Source Code
                    </a>
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
