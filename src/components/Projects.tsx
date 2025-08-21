import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with React, Node.js, and PostgreSQL. Features include user authentication, payment processing, and admin dashboard.",
      tech: ["React", "Node.js", "PostgreSQL", "Stripe", "AWS"],
      image: "gradient-1",
      github: "#",
      live: "https://apijava-50030039749.development.catalystappsail.in",
      featured: true,
    },
    {
      title: "AI Chat Application",
      description: "Real-time chat application with AI integration using OpenAI API. Built with Next.js, Socket.io, and MongoDB.",
      tech: ["Next.js", "Socket.io", "MongoDB", "OpenAI", "TailwindCSS"],
      image: "gradient-2",
      github: "#",
      live: "#",
      featured: false,
    },
    {
      title: "Task Management System",
      description: "Collaborative task management tool with drag-and-drop interface, real-time updates, and team collaboration features.",
      tech: ["React", "TypeScript", "Firebase", "Framer Motion"],
      image: "gradient-3",
      github: "#",
      live: "#",
      featured: false,
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio with 3D animations, interactive particles, and smooth transitions using Three.js and Framer Motion.",
      tech: ["React", "Three.js", "Framer Motion", "TailwindCSS"],
      image: "gradient-4",
      github: "#",
      live: "#",
      featured: false,
    },
    {
      title: "Weather Dashboard",
      description: "Weather forecast application with interactive maps, location-based forecasts, and beautiful data visualizations.",
      tech: ["Vue.js", "D3.js", "Express", "Weather API"],
      image: "gradient-5",
      github: "#",
      live: "#",
      featured: false,
    },
    {
      title: "Blockchain Explorer",
      description: "Cryptocurrency blockchain explorer with real-time transaction tracking and comprehensive analytics.",
      tech: ["React", "Web3.js", "GraphQL", "Node.js"],
      image: "gradient-6",
      github: "#",
      live: "#",
      featured: false,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const getGradientClass = (image: string) => {
    const gradients = {
      "gradient-1": "bg-gradient-to-br from-blue-500/20 to-purple-500/20",
      "gradient-2": "bg-gradient-to-br from-green-500/20 to-blue-500/20",
      "gradient-3": "bg-gradient-to-br from-purple-500/20 to-pink-500/20",
      "gradient-4": "bg-gradient-to-br from-yellow-500/20 to-red-500/20",
      "gradient-5": "bg-gradient-to-br from-cyan-500/20 to-blue-500/20",
      "gradient-6": "bg-gradient-to-br from-orange-500/20 to-red-500/20",
    };
    return gradients[image as keyof typeof gradients] || gradients["gradient-1"];
  };

  return (
    <>
    <Helmet>
                  {/* Basic Meta */}
          <meta charSet="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Projects page</title>
          <meta name="description"
            content="Explore Theeran's portfolio: Full Stack Developer, React & TypeScript expert. View projects, skills, and GitHub contributions." />

          <meta name="author" content="Theeran" />
          <meta name="robots" content="index, follow" />
          <meta name="keywords"
            content="Theeran Portfolio, Theeran, Full Stack Developer, React Developer, TypeScript Expert, JavaScript Developer, Web Development, GitHub Projects" />

          {/* Canonical URL */}
          <link rel="canonical" href="https://theeran-portfolio.web.app/" />

          {/* Favicon */}
          <link rel="icon" href="/image/Letter_T_Thunder_Logo-removebg-preview.png" type="image/png" />

          {/* Open Graph (For Facebook, WhatsApp, LinkedIn) */}
          <meta property="og:title" content="Theeran Portfolio – Full Stack Developer | React & TypeScript Expert" />
          <meta property="og:description"
            content="Explore Theeran's portfolio: Full Stack Developer, React & TypeScript expert. View projects, skills, and GitHub contributions." />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://theeran-portfolio.web.app/" />
          <meta property="og:image" content="https://theeran-portfolio.web.app/image/Letter-T-Thunder-Logo.jpg" />

          {/* Twitter Card (For Twitter/X) */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Theeran Portfolio – Full Stack Developer | React & TypeScript Expert" />
          <meta name="twitter:description"
            content="Explore Theeran's portfolio: Full Stack Developer, React & TypeScript expert. View projects, skills, and GitHub contributions." />
          <meta name="twitter:image" content="https://theeran-portfolio.web.app/images/letter-t-thunder-logo.jpg" />

          {/* GitHub Profile (Schema Markup)  */}
          {/* <script type="application/ld+json">
            {
              "@context": "https://schema.org",
            "@type": "Person",
            "name": "Theeran",
            "url": "https://theeran-portfolio.web.app/",
            "image": "https://theeran-portfolio.web.app/images/letter-t-thunder-logo.jpg",
            "jobTitle": "Full Stack Developer",
            "knowsAbout": ["React", "TypeScript", "JavaScript", "Web Development", "Frontend", "Backend"],
            "sameAs": [
            "https://github.com/Theeran05",
            "https://www.linkedin.com/in/theeran-a-09307931b/"
            ]
        }
          </script> */}
        
      </Helmet>
    
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-aurora">
              Featured Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A showcase of my latest work and personal projects
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className={`group relative rounded-2xl border border-border/50 backdrop-blur-sm overflow-hidden hover:border-primary/50 transition-all duration-500 hover:glow-cyan ${
                  project.featured ? "lg:col-span-2" : ""
                }`}
              >
                {/* Project Image/Background */}
                <div className={`h-48 ${project.featured ? "lg:h-64" : ""} ${getGradientClass(project.image)} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex space-x-2">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-background/80 backdrop-blur-sm border border-border rounded-lg hover:border-primary transition-colors"
                        aria-label="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </motion.a>
                      <motion.a
                        href={project.live}
                        target="_blank"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-background/80 backdrop-blur-sm border border-border rounded-lg hover:border-primary transition-colors"
                        aria-label="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </motion.a>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6 bg-card/50 backdrop-blur-sm">
                  <h3 className="text-xl font-semibold mb-3 text-gradient-neon group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary border border-primary/20 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-primary/50 text-primary hover:bg-primary/10"
                      asChild
                    >
                      <a href={project.github} className="flex items-center justify-center">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50"
                      asChild
                    >
                      <a href={project.live} className="flex items-center justify-center">
                        <Eye className="w-4 h-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View More Projects */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-12"
          >
            <Button
              variant="outline"
              size="lg"
              className="border-primary/50 text-primary hover:bg-primary/10 px-8"
            >
              <Github className="w-5 h-5 mr-2" />
              View All Projects on GitHub
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
    </>
  );
};

export default Projects;