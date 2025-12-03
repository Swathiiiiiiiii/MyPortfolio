import { motion } from "framer-motion";
import { Code, Database, Wrench, Brain, Server } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import SectionHeader from "./SectionHeader";

const skillCategories = [
  {
    title: "Languages",
    icon: Code,
    color: "text-primary",
    bgColor: "bg-primary/10",
    skills: [
      { name: "Python", level: 90 },
      { name: "Java", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "C", level: 75 },
      { name: "SQL", level: 85 },
      { name: "HTML/CSS", level: 90 },
    ],
  },
  {
    title: "Frameworks & Libraries",
    icon: Server,
    color: "text-accent",
    bgColor: "bg-accent/10",
    skills: [
      { name: "TensorFlow", level: 85 },
      { name: "Flask", level: 88 },
      { name: "Streamlit", level: 85 },
      { name: "Scikit-learn", level: 90 },
      { name: "Pandas", level: 92 },
      { name: "NumPy", level: 90 },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "MongoDB", level: 75 },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    skills: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Jupyter", level: 88 },
      { name: "Google Colab", level: 85 },
    ],
  },
  {
    title: "Concepts",
    icon: Brain,
    color: "text-rose-500",
    bgColor: "bg-rose-500/10",
    skills: [
      { name: "Machine Learning", level: 88 },
      { name: "Data Structures", level: 90 },
      { name: "Operating Systems", level: 82 },
      { name: "Computer Networks", level: 80 },
      { name: "DBMS", level: 85 },
      { name: "Project Management", level: 78 },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-24 px-6 relative"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(94,234,212,0.12),_transparent_55%),radial-gradient(circle_at_bottom_right,_rgba(129,140,248,0.14),_transparent_60%)]" />
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="Skills & Expertise"
          subtitle="Technical proficiencies and core competencies"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="group"
            >
              <Card
                className="p-6 h-full bg-card/80 backdrop-blur-2xl border border-border/60 group-hover:border-primary/40 group-hover:shadow-[0_0_40px_rgba(129,140,248,0.25)] transition-all duration-300"
                data-testid={`card-skill-category-${categoryIndex}`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2 rounded-md ${category.bgColor}`}>
                    <category.icon className={`h-5 w-5 ${category.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: categoryIndex * 0.1 + skillIndex * 0.05,
                      }}
                    >
                      <div className="flex justify-between mb-1.5">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <Progress
                        value={skill.level}
                        className="h-1.5 overflow-hidden"
                      />
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
