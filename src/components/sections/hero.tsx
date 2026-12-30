import React from "react";
import { File } from "lucide-react";
import { config } from "@/data/config";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import SocialMediaButtons from "../social/social-media-icons";
import { Button } from "../ui/button";
import SectionWrapper from "../ui/section-wrapper";

// The preloader covers the hero while loading: render it plain so the server html
// carries the text, then swap to the animated wrappers.
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;
const Box = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.JSX.Element }) =>
  animate ? <BoxReveal delay={delay} width="100%">{children}</BoxReveal> : <div className="w-full">{children}</div>;

const HeroSection = () => {
  const { isLoading } = usePreloader();
  const [first, last] = config.author.split(" ");

  return (
    <SectionWrapper id="hero" className="relative h-screen w-full">
      <div className="grid md:grid-cols-2">
        <div className="z-[2] flex h-[calc(100dvh-3rem)] flex-col items-center justify-start pt-24 md:h-[calc(100dvh-4rem)] md:items-start md:justify-center md:p-10 lg:p-16 xl:p-24">
          <div className="flex flex-col">
            <Blur animate={!isLoading} delay={0.7}>
              <p className="cursor-default text-zinc-400 sm:text-xl">Hi, I am</p>
            </Blur>
            <Blur animate={!isLoading} delay={1}>
              <h1 className="-ml-[3px] mt-1 cursor-default font-display text-5xl font-bold leading-none text-slate-50 lg:text-6xl xl:text-7xl 2xl:text-8xl">
                {first}
                <br />
                {last}
              </h1>
            </Blur>
            <Blur animate={!isLoading} delay={1.2}>
              <p className="mt-3 cursor-default text-zinc-400 sm:text-xl">
                {config.tagline} in {config.location}
              </p>
            </Blur>
            <div className="mt-8 flex w-fit flex-col gap-3">
              <Box animate={!isLoading} delay={2}>
                <Button asChild className="w-full gap-2">
                  <a href={config.resume} target="_blank">
                    <File className="size-4" />
                    Resume
                  </a>
                </Button>
              </Box>
              <div className="flex gap-2">
                <Button asChild variant="outline">
                  <a href="#contact">Hire me</a>
                </Button>
                <SocialMediaButtons variant="outline" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
