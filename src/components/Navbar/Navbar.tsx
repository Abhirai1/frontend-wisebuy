import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/theme/ThemeToggle";
import Logo from "@/assets/logo (2).png";

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Product", href: "/product" },
  { label: "Compare", href: "/comparison" },
  { label: "About", href: "/about" },
];

export const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <header className="border border-x border-t border-b-4 border-muted shadow-md rounded-b-2xl px-4 py-3 md:px-12 bg-background text-foreground">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
      <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-all duration-200">
        <img src={Logo} alt="WiseBuy" className="h-10 w-auto" />
        <h1 className="text-2xl font-bold">WiseBuy</h1>
      </Link>
    </div>

        <nav className="flex gap-4 items-center">
          {navLinks.map((link) => (
            <Link key={link.label} to={link.href}>
              <Button
                variant={location.pathname === link.href ? "default" : "ghost"}
              >
                {link.label}
              </Button>
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
