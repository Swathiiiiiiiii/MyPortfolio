import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail, Heart } from "lucide-react";
import Logo from "./Logo";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-border/60 bg-card/70 backdrop-blur-2xl">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Logo size="sm" animated={false} />
            <span className="font-semibold">A N Swathi</span>
          </div>

          <div className="flex items-center gap-4">
            <Button
              size="icon"
              variant="ghost"
              asChild
              data-testid="footer-link-github"
            >
              <a
                href="https://github.com/Swathiiiiiiiii"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button
              size="icon"
              variant="ghost"
              asChild
              data-testid="footer-link-linkedin"
            >
              <a
                href="https://linkedin.com/in/swathi-gowda-7713b71bb"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button
              size="icon"
              variant="ghost"
              asChild
              data-testid="footer-link-email"
            >
              <a href="mailto:swathi.1si22cs001@gmail.com">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>

          <Button
            size="icon"
            variant="outline"
            onClick={scrollToTop}
            data-testid="button-scroll-top"
          >
            <ArrowUp className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-8 pt-8 border-t border-border/50 text-center">
          <p className="text-sm text-muted-foreground">
            {currentYear} A N Swathi. Built with{" "}
            <Heart className="inline h-3 w-3 text-red-500 mx-1" /> using React &
            Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
