import { motion } from "framer-motion";
import { Github } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import SectionHeader from "./SectionHeader";
import { projects } from "@/data/portfolio";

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
