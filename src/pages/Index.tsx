import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Hero3D from "@/components/Hero3D";
import ParticlesBackground from "@/components/ParticlesBackground";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen bg-background bg-slate-900 relative overflow-x-hidden w-full">
    {/* <div className="relative min-h-screen overflow-hidden"> */}
      {/* Global Particles Background */}
      <div className="absolute inset-0 z-0">
        <ParticlesBackground />
      </div>


      {/* Main Content */}
      
      {/* Navigation */}
      <Navigation />
      
      {/* Page Sections */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Hero3D />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </motion.div>
      
      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/20 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-muted-foreground mb-4 md:mb-0">
              © 2024 Your Name. Built with React, Three.js, and Framer Motion.
            </div>
            <div className="flex space-x-4 text-sm text-muted-foreground">
              <span>Made with ❤️ using modern web technologies</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
