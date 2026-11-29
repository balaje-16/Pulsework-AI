
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Hexagon } from "lucide-react";
import { Button } from "@/components/ui/button";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "About", href: "#about" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090d16]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <Hexagon className="h-7 w-7 text-cyan-400" />
          <span className="text-xl font-bold tracking-tight text-white">
            PulseWorks<span className="text-cyan-400">.AI</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="ghost"
            className="text-slate-300 hover:text-white"
            onClick={() => navigate("/login")}
          >
            Login
          </Button>
          <Button
            className="bg-cyan-500 text-slate-950 hover:bg-cyan-400"
            onClick={() => navigate("/register")}
          >
            Get Started
          </Button>
        </div>

        <button
          className="text-white md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {menuOpen && (
        <div className="flex flex-col gap-4 border-t border-white/10 bg-[#090d16] px-6 py-5 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-slate-300"
            >
              {link.label}
            </a>
          ))}
          <Button onClick={() => navigate("/login")} variant="outline">
            Login
          </Button>
          <Button
            onClick={() => navigate("/register")}
            className="bg-cyan-500 text-slate-950"
          >
            Get Started
          </Button>
        </div>
      )}
    </header>
  );
}

export default Navbar;
