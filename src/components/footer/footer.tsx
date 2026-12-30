import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";

function Footer() {
  return (
    <footer className="relative z-10 flex w-full shrink-0 flex-col items-center gap-2 border-t border-border px-4 py-6 sm:flex-row sm:justify-between md:px-6">
      <p className="text-xs text-muted-foreground">© 2026 {config.author}</p>
      <SocialMediaButtons />
      <p className="text-xs text-muted-foreground">
        Design based on{" "}
        <a
          href="https://github.com/Naresh-Khatri/3d-portfolio"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-4 hover:text-foreground"
        >
          3d-portfolio
        </a>{" "}
        by Naresh Khatri (MIT)
      </p>
    </footer>
  );
}

export default Footer;
