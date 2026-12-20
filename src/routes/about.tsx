import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { SkillsGrid } from "@/components/site/SkillsGrid";
import { Sparkles, Target, Users } from "lucide-react";


export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Mohamed Samba Doumbia" },
      {
        name: "description",
        content:
          "Computer Engineer and Full-Stack Software Developer building reliable web applications, real-time systems, and machine learning solutions.",
      },
      { property: "og:title", content: "About — Mohamed Samba Doumbia" },
      {
        property: "og:description",
        content:
          "Explore Mohamed Samba Doumbia's background, projects, and experience in full-stack software engineering, AI integration, and machine learning.",
      },
    ],
  }),
  component: About,
});



const traits = [
  {
    icon: Sparkles,
    title: "Engineering craft",
    body:
      "I build systems that are fast, reliable, and intuitive, with a strong focus on performance, maintainability, and clean architecture.",
  },
  {
    icon: Target,
    title: "Outcome-driven",
    body:
      "I focus on solving real problems, improving system performance, and delivering solutions that create meaningful value for users.",
  },
  {
    icon: Users,
    title: "Team impact",
    body:
      "I contribute beyond writing code through clear documentation, thoughtful collaboration, and simplifying complex technical challenges.",
  },
];


function About() {
  return (
    <>
      <Section
        eyebrow="About"
        title="Full-stack engineer focused on real-world systems."
        description="I build end-to-end applications with a strong focus on performance, real-time data synchronization, and scalable architecture. My work spans from frontend interfaces to backend systems, with a particular interest in solving complex state and concurrency problems."
      >
        <div className="grid md:grid-cols-3 gap-5">
          {traits.map((t) => (
            <div
              key={t.title}
              className="glass rounded-2xl p-6 hover:-translate-y-1 transition-transform"
            >
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/15 text-primary mb-4">
                <t.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display font-semibold">{t.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">
                {t.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Skills" title="Core technologies and tools">
        <SkillsGrid />
      </Section>
    </>
  );
}