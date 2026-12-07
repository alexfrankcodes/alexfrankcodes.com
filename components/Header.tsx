import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

/* The top bar for pages outside the homepage, where there is no pinned
   identity column to lead back home. */
const Header = () => (
  <header className="flex items-center justify-between gap-4 border-b border-border py-4">
    <Link
      href="/"
      className="font-semibold tracking-tight text-foreground transition-colors duration-150 hover:text-accent"
    >
      Alex Frank
    </Link>
    <ThemeToggle />
  </header>
);

export default Header;
