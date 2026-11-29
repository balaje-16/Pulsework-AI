
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Hexagon,
  ClipboardPlus,
  LayoutDashboard,
} from "lucide-react";
import { Button } from "@/components/ui/button";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "About", href: "#about" },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090d16]/90 backdrop-blur-xl">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => setMenuOpen(false)}
        >
          <Hexagon className="h-7 w-7 text-cyan-400" />

          <span className="text-xl font-bold tracking-tight text-white">
            PulseWorks<span className="text-cyan-400">.AI</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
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

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 md:flex">

          <Button
            variant="ghost"
            className="text-slate-300 hover:text-white"
            onClick={() => handleNavigation("/login")}
          >
            Login
          </Button>

          <Button
            className="bg-cyan-500 text-slate-950 hover:bg-cyan-400"
            onClick={() => handleNavigation("/register")}
          >
            Get Started
          </Button>

          <Button
            variant="outline"
            className="border-cyan-400/30 text-cyan-300 hover:bg-cyan-400/10 hover:text-cyan-200"
            onClick={() => handleNavigation("/create-task")}
          >
            <ClipboardPlus size={16} className="mr-2" />
            Create Task
          </Button>
          <Button
            variant="outline"
            className="border-white/10 text-slate-300 hover:bg-white/5 hover:text-white"
            onClick={() => handleNavigation("/dashboard")}
            >
            <LayoutDashboard size={16} className="mr-2" />
            Dashboard
            </Button>

        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="text-white md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </nav>

      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <div className="flex flex-col gap-4 border-t border-white/10 bg-[#090d16] px-6 py-5 md:hidden">

          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-slate-300 hover:text-white"
            >
              {link.label}
            </a>
          ))}

          <Button
            variant="outline"
            onClick={() => handleNavigation("/login")}
          >
            Login
          </Button>

          <Button
            onClick={() => handleNavigation("/register")}
            className="bg-cyan-500 text-slate-950"
          >
            Get Started
          </Button>

          <Button
            variant="outline"
            className="border-cyan-400/30 text-cyan-300"
            onClick={() => handleNavigation("/create-task")}
          >
            <ClipboardPlus size={16} className="mr-2" />
            Create Task
          </Button>
          <Button
            variant="outline"
            onClick={() => handleNavigation("/dashboard")}
            >
            <LayoutDashboard size={16} className="mr-2" />
            Dashboard
            </Button>
        </div>
      )}

    </header>
  );
}

export default Navbar;
