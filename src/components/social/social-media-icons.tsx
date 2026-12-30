import { Github, Linkedin, Mail } from "lucide-react";
import { config } from "@/data/config";
import { Button } from "../ui/button";

const LINKS = [
  { name: "GitHub", href: config.social.github, Icon: Github },
  { name: "LinkedIn", href: config.social.linkedin, Icon: Linkedin },
  { name: "Email", href: `mailto:${config.email}`, Icon: Mail },
];

export default function SocialMediaButtons({ variant = "ghost" }: { variant?: "ghost" | "outline" }) {
  return (
    <div className="z-10 flex items-center gap-2">
      {LINKS.map(({ name, href, Icon }) => (
        <Button key={name} variant={variant} asChild className="cursor-can-hover">
          <a href={href} aria-label={name} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
            <Icon className="size-4" />
          </a>
        </Button>
      ))}
    </div>
  );
}
