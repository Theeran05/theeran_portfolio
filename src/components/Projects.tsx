import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const projects = [
    {
      title: "HR Policy RAG AI Assistant",
      description:
        "An AI chatbot that answers employee questions about an HR policy PDF using Retrieval-Augmented Generation. A FastAPI backend reads the PDF, splits it into overlapping 900-character chunks, embeds them and stores the vectors in Pinecone. Each question is embedded, the top matching chunks are retrieved, and an LLM (via OpenRouter) answers strictly from that context, saying so when the document has no answer instead of guessing. The chat UI, built in plain HTML, CSS and JavaScript, renders Markdown answers, shows the source chunks behind each reply, lets you tune top_k, and shows live API health. Deployed on Vercel.",
      tech: [
        "Python",
        "FastAPI",
        "RAG",
        "Pinecone",
        "OpenRouter LLM",
        "Embeddings",
        "PyPDF",
        "JavaScript",
        "HTML/CSS",
        "Vercel",
      ],
      image: "/image/HR_RAG_AI.png",
      gradient: "gradient-3",
      github: "https://github.com/Theeran05/RAG_chatbot.git",
      live: "https://rag-chatbot-psi-three.vercel.app/",
      featured: true,
    },
    {
      title: "QR Generator",
      description:
        "A modern QR code generator built with React and TypeScript...",
      tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "Firebase"],
      // real image URL (screenshot)
      image: "/image/qrproject.png",
      gradient: "gradient-1",
      github: "https://github.com/Theeran05/qr-flash-craft.git",
      live: "https://qrcraft-theeran.web.app/",
      featured: false,
    },
    {
      title: "Simple Kanban Task Manager",
      description: "A lightweight Kanban-style task management application built with React and Tailwind CSS. Diclaimer: This is a simple project for learning purpose and It's only works on the desktop version.",
      tech: ["React", "Typescript", "Tailwand CSS", "Dnd kit", "Firebase"],
      image: "/image/kanbanboard.png",
      gradient: "gradient-5",
      github: "https://github.com/Theeran05/Simple-Kanban-Task-Manager",
      live: "https://simple-kanban-task-manager.netlify.app/",
      featured: false,
    },
    {
      title: "Weather Dashboard",
      description: "Weather forecast application with interactive maps, location-based forecasts, and beautiful data visualizations.",
      tech: ["React", "Javascript", "Weather API", "Firebase"],
      image: "/image/weatherproject.png",
      gradient: "gradient-5",
      github: "https://github.com/Theeran05/Weather-App.git",
      live: "https://weather-app-afd81.web.app/",
      featured: false,
    },
    // ... rest of projects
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

  const getGradientClass = (gradient) => {
    const gradients = {
      "gradient-1": "bg-gradient-to-br from-blue-500/20 to-purple-500/20",
      "gradient-2": "bg-gradient-to-br from-green-500/20 to-blue-500/20",
      "gradient-3": "bg-gradient-to-br from-purple-500/20 to-pink-500/20",
      "gradient-4": "bg-gradient-to-br from-yellow-500/20 to-red-500/20",
      "gradient-5": "bg-gradient-to-br from-cyan-500/20 to-blue-500/20",
      "gradient-6": "bg-gradient-to-br from-orange-500/20 to-red-500/20",
    };
    return gradients[gradient] || gradients["gradient-1"];
  };

  return (
    <>
      <Helmet>
        <title>Projects page</title>
        <meta
          name="description"
          content="Explore Theeran's portfolio projects"
        />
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
              {projects.map((project) => {
                // state for fallback
                const [imgError, setImgError] = useState(false);

                return (
                  <motion.div
                    key={project.title}
                    variants={itemVariants}
                    whileHover={{ y: -10 }}
                    className={`group relative h-full flex flex-col rounded-2xl border border-border/50 backdrop-blur-sm overflow-hidden hover:border-primary/50 transition-all duration-500 hover:glow-cyan ${project.featured ? "lg:col-span-2" : ""
                      }`}
                  >
                    {/* Project Image */}
                    <div
                      className={`h-48 ${project.featured ? "lg:h-64" : ""
                        } relative overflow-hidden ${getGradientClass(
                          project.gradient
                        )}`}
                    >
                      {!imgError && project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          onError={() => setImgError(true)}
                          className="absolute inset-0 w-full h-75 object-cover"
                        />
                      ) : null}

                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

                      {/* Hover buttons */}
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
                    <div className="p-6 bg-card/50 backdrop-blur-sm flex flex-col flex-1">
                      <h3 className="text-xl font-semibold mb-3 text-gradient-neon group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-4 min-h-[6rem]">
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
                      <div className="flex space-x-3 mt-auto pt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 border-primary/50 text-primary hover:bg-primary/10"
                          asChild
                        >
                          <a
                            href={project.github}
                            className="flex items-center justify-center"
                          >
                            <Github className="w-4 h-4 mr-2" />
                            Code
                          </a>
                        </Button>
                        <Button
                          size="sm"
                          className="flex-1 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50"
                          asChild
                        >
                          <a
                            href={project.live}
                            className="flex items-center justify-center"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            Demo
                          </a>
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* View More Projects */}
            <motion.div variants={itemVariants} className="text-center mt-12">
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
