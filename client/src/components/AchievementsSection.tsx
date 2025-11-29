import { motion } from "framer-motion";
import {
  Trophy,
  Award,
  Medal,
  BookOpen,
  Users,
  Zap,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SectionHeader from "./SectionHeader";

const achievements = [
  {
    title: "3rd Place - HackkShetra 2024",
    subtitle: "Cybersecurity Track",
    organization: "VVCE Mysore",
    icon: Trophy,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/30",
  },
  {
    title: "Best Ambassador Award",
    subtitle: "IEEE YESIST12 Global Challenge",
    organization: "IEEE 2025",
    icon: Award,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/30",
  },
];

const certifications = [
  {
    title: "DSA Certificate",
    platform: "GeeksforGeeks",
    date: "Sep 2024",
    icon: BookOpen,
  },
  {
    title: "Intro to Machine Learning",
    platform: "NPTEL",
    date: "Oct 2024",
    icon: BookOpen,
  },
  {
    title: "Web Dev Bootcamp",
    platform: "Udemy",
    date: "Jan 2024",
    icon: BookOpen,
  },
  {
    title: "Python & GitHub Web Dev",
    platform: "Online",
    date: "July 2024",
    icon: BookOpen,
  },
];

const extracurricular = [
  {
    title: "Joint Secretary",
    organization: "IEEE Membership Development Committee (MDC)",
    icon: Users,
    description: "Leading membership growth initiatives and community engagement",
  },
  {
    title: "7 Hackathons",
    organization: "Including SIH 2023/24 & HackkShetra",
    icon: Zap,
    description: "Active participant in national-level hackathons",
  },
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="Achievements & Certifications"
          subtitle="Recognition, certifications, and leadership roles"
        />

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-md bg-yellow-500/10">
              <Trophy className="h-5 w-5 text-yellow-500" />
            </div>
            <h3 className="text-2xl font-semibold">Awards & Recognition</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  className={`p-6 border-2 ${achievement.borderColor} bg-gradient-to-br from-background to-muted/50`}
                  data-testid={`card-achievement-${index}`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-md ${achievement.bgColor}`}>
                      <achievement.icon
                        className={`h-6 w-6 ${achievement.color}`}
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold mb-1">
                        {achievement.title}
                      </h4>
                      <p className="text-primary font-medium mb-1">
                        {achievement.subtitle}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {achievement.organization}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-md bg-blue-500/10">
                <BookOpen className="h-5 w-5 text-blue-500" />
              </div>
              <h3 className="text-2xl font-semibold">Certifications</h3>
            </div>

            <div className="grid gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card
                    className="p-4 flex items-center justify-between"
                    data-testid={`card-certification-${index}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-md bg-muted">
                        <cert.icon className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <h4 className="font-medium">{cert.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {cert.platform}
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline">{cert.date}</Badge>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-md bg-green-500/10">
                <Users className="h-5 w-5 text-green-500" />
              </div>
              <h3 className="text-2xl font-semibold">Extracurricular</h3>
            </div>

            <div className="space-y-4">
              {extracurricular.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card
                    className="p-6"
                    data-testid={`card-extracurricular-${index}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-md bg-primary/10">
                        <activity.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold mb-1">
                          {activity.title}
                        </h4>
                        <p className="text-primary font-medium text-sm mb-2">
                          {activity.organization}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {activity.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
