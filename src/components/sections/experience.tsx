import { motion } from "motion/react";
import { ABOUT, CERTIFICATIONS, EDUCATION, EXPERIENCE, SKILLS, type Experience } from "@/data/constants";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import SectionWrapper from "../ui/section-wrapper";
import { usePreloader } from "../preloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CARD = "group border-border bg-card shadow-sm transition-colors duration-300 hover:border-primary/20";

const ExperienceSection = () => (
  <SectionWrapper id="experience" className="flex min-h-[120vh] flex-col items-center justify-center py-20">
    <div className="mx-auto w-full max-w-4xl px-4 md:px-8">
      <SectionHeader id="experience" title="Experience" desc={ABOUT} className="static mb-12 mt-0 md:mb-16" />
      <div className="relative flex flex-col gap-8 md:gap-12">
        <div className="absolute bottom-4 left-1/2 top-4 hidden w-px bg-border md:block" />
        {[...EXPERIENCE, ...EDUCATION].map((item) => (
          <Reveal key={item.id}>
            <ExperienceCard item={item} />
          </Reveal>
        ))}
        <Reveal>
          <Card className={CARD}>
            <CardHeader className="pb-3">
              <CardTitle className="text-xl font-bold tracking-tight">Certifications</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                {CERTIFICATIONS.map(({ name, issuer }) => (
                  <li key={name} className="flex flex-col justify-between gap-x-8 sm:flex-row">
                    <span className="text-foreground/90">{name}</span>
                    <span className="shrink-0">{issuer}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </div>
  </SectionWrapper>
);

const Reveal = ({ children }: { children: React.ReactNode }) => {
  const { isLoading } = usePreloader();
  return (
    // Under the preloader there is no hidden start style, so the server html shows the text.
    <motion.div
      key={isLoading ? "static" : "reveal"}
      className="relative"
      initial={isLoading ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: true, margin: "-50px" }}
    >
      {children}
    </motion.div>
  );
};

const ExperienceCard = ({ item }: { item: Experience }) => (
  <Card className={CARD}>
    <CardHeader className="pb-3">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
        <div className="space-y-1">
          <CardTitle className="text-xl font-bold tracking-tight">{item.title}</CardTitle>
          <p className="text-muted-foreground">{item.company}</p>
        </div>
        <p className="shrink-0 text-sm text-muted-foreground">{item.period}</p>
      </div>
    </CardHeader>
    <CardContent className="space-y-6">
      <ul className="ml-4 list-outside list-disc space-y-2 leading-relaxed text-muted-foreground">
        {item.description.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {item.skills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {item.skills.map((name) => (
            <Badge key={name} variant="outline" className="gap-1.5 border-transparent bg-secondary/30 text-xs font-normal text-muted-foreground">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={SKILLS[name].icon} alt="" className="size-3.5 object-contain" />
              {SKILLS[name].label}
            </Badge>
          ))}
        </div>
      )}
    </CardContent>
  </Card>
);

export default ExperienceSection;
