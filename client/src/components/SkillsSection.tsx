import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import SectionHeader from "./SectionHeader";
import { skillCategories, softSkills } from "@/data/portfolio";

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

        <div className="mt-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold mb-2 text-center"
          >
            Additional Strengths
          </motion.h3>
          <p className="text-muted-foreground text-center mb-10">
            Beyond code — the human skills that move projects forward
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {softSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group"
              >
                <Card
                  className="p-6 h-full bg-card/80 backdrop-blur-2xl border border-border/60 group-hover:border-accent/40 group-hover:shadow-[0_0_40px_rgba(94,234,212,0.22)] group-hover:-translate-y-1 transition-all duration-300"
                  data-testid={`card-soft-skill-${index}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-md bg-accent/10">
                      <skill.icon className="h-5 w-5 text-accent" />
                    </div>
                    <h4 className="text-lg font-semibold">{skill.name}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {skill.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
