import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SectionHeader from "./SectionHeader";

const experiences = [
  {
    type: "work",
    title: "Apprentice",
    company: "Morgan Stanley",
    location: "Bangalore, Karnataka",
    period: "Current",
    description:
      "Working as an apprentice, gaining hands-on experience in financial technology and software development practices at one of the world's leading fintech companies.",
    skills: ["Financial Tech", "Software Development", "Problem Solving"],
    featured: true,
  },
];

const education = [
  {
    degree: "B.E. in Computer Science",
    institution: "Siddaganga Institute of Technology",
    location: "Tumkur, Karnataka",
    period: "Dec 2022 – Dec 2026",
    grade: "CGPA: 9.7",
    featured: true,
  },
  {
    degree: "Pre-University (PCMB Stream)",
    institution: "Jawahar Navodaya Vidyalaya",
    location: "Hassan, Karnataka",
    period: "June 2020 – Mar 2022",
    grade: "93%",
  },
  {
    degree: "Secondary Education",
    institution: "Jawahar Navodaya Vidyalaya",
    location: "Hassan, Karnataka",
    period: "June 2019 – May 2020",
    grade: "93%",
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 px-6 relative"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_left,_rgba(56,189,248,0.08),_transparent_55%),radial-gradient(circle_at_right,_rgba(129,140,248,0.12),_transparent_55%)]" />
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="Experience & Education"
          subtitle="My professional journey and academic achievements"
        />

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-md bg-primary/10">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold">Work Experience</h3>
            </div>

            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <Card
                    className={`p-6 border bg-card/70 backdrop-blur-xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ${
                      exp.featured
                        ? "border-primary/40 shadow-[0_0_40px_rgba(56,189,248,0.25)]"
                        : ""
                    }`}
                    data-testid={`card-experience-${index}`}
                  >
                    {exp.featured && (
                      <Badge className="mb-4 bg-gradient-to-r from-primary to-accent border-0 text-white">
                        Featured
                      </Badge>
                    )}
                    <h4 className="text-xl font-semibold mb-1">{exp.title}</h4>
                    <p className="text-lg text-primary font-medium mb-3">
                      {exp.company}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, skillIndex) => (
                        <Badge
                          key={skillIndex}
                          variant="secondary"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-md bg-accent/10">
                <GraduationCap className="h-5 w-5 text-accent" />
              </div>
              <h3 className="text-2xl font-semibold">Education</h3>
            </div>

            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-amber-500 to-accent" />

              <div className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative pl-10 group"
                  >
                    <div className="absolute left-2 top-2 w-4 h-4 rounded-full bg-gradient-to-r from-primary to-accent" />
                    <Card
                      className={`p-6 bg-card/70 backdrop-blur-xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ${
                        edu.featured
                          ? "border border-primary/40 shadow-[0_0_40px_rgba(129,140,248,0.25)]"
                          : "border border-border/60"
                      }`}
                      data-testid={`card-education-${index}`}
                    >
                      {edu.featured && (
                        <Badge className="mb-4 bg-gradient-to-r from-primary to-accent border-0 text-white">
                          Current
                        </Badge>
                      )}
                      <h4 className="text-lg font-semibold mb-1">
                        {edu.degree}
                      </h4>
                      <p className="text-primary font-medium mb-2">
                        {edu.institution}
                      </p>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-2">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {edu.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {edu.period}
                        </span>
                      </div>
                      <Badge
                        variant="outline"
                        className="text-primary border-primary/50"
                      >
                        {edu.grade}
                      </Badge>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
