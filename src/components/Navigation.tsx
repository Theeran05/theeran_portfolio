import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Github, Linkedin, Mail, Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from '/image/Letter_T_Thunder_Logo-removebg-preview.png'; // Adjust the path as necessary
import ParticleBackground from "./ParticlesBackground";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    document.body.classList.toggle("light", theme === "light");
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { icon: Github, href: "https://github.com/Theeran05", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/theeran-a-webdev", label: "LinkedIn" },
    { icon: Mail, href: "#contact", label: "Email" },

  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          // ? "bg-background bg-opacity-80 backdrop-blur-md border-b border-border"
          // : "bg-transparent bg-opacity-80 border-b border-border"
          ? "dark:bg-black/30 backdrop-blur-md border-b border-border"
          : "bg-transparent"
          }`}
      //  className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-background bg-opacity-80 backdrop-blur-md border-b border-border"
      // }`}


      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold text-gradient-neon cursor-pointer"
            onClick={() => scrollToSection("#home")}
          >
            <span className="text-2xl font-bold text-gradient-neon">Theeran Portfolio</span>
          </motion.div>
          {/* <motion.div
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer flex items-center"
            onClick={() => scrollToSection("#home")}
          >
            <img
              src={Logo}
              alt="Theeran Portfolio Logo"
              className="w-14 h-14 object-contain rounded-full mr-1"
            />
            <span className="text-2xl font-bold text-gradient-neon">Theeran Portfolio</span>
          </motion.div> */}

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.button
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => scrollToSection(item.href)}
                className="relative text-foreground hover:text-primary transition-colors duration-300 group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary transition-all duration-300 group-hover:w-full" />
              </motion.button>
            ))}
          </div>

          {/* Social Links - Desktop + Theme Toggle */}
          <div className="hidden md:flex items-center space-x-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2 rounded-full bg-card/50 backdrop-blur-sm border border-border hover:border-primary hover:glow-cyan transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
            {/* Theme Toggle Button */}
            <button
              onClick={handleThemeToggle}
              className="p-2 rounded-full bg-card/50 backdrop-blur-sm border border-border hover:border-primary transition-all duration-300"
              aria-label="Toggle theme"
              type="button"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, x: "100%" }}
        animate={{
          opacity: isMobileMenuOpen ? 1 : 0,
          x: isMobileMenuOpen ? 0 : "100%",
        }}
        transition={{ duration: 0.3 }}
        className="fixed inset-y-0 right-0 z-40 w-64 bg-background/95 backdrop-blur-lg border-l border-border md:hidden"
      >
        <div className="flex flex-col p-6 mt-16 space-y-6">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.href)}
              className="text-left text-foreground hover:text-primary transition-colors duration-300"
            >
              {item.name}
            </button>
          ))}

          <div className="flex items-center space-x-4 pt-6 border-t border-border">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="p-2 rounded-full bg-card/50 backdrop-blur-sm border border-border hover:border-primary hover:glow-cyan transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
            {/* Theme Toggle Button for Mobile */}
            <button
              onClick={handleThemeToggle}
              className="p-2 rounded-full bg-card/50 backdrop-blur-sm border border-border hover:border-primary transition-all duration-300"
              aria-label="Toggle theme"
              type="button"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-30 bg-background/50 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      <ParticleBackground theme={theme} />
    </>
  );
};

export default Navigation;