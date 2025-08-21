import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Coffee, Heart, Lightbulb } from "lucide-react";
import MyImage from "/public/image/Letter_T_Thunder_Logo-removebg-preview.png";
import { Helmet } from "react-helmet";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const stats = [
    { icon: Code, value: "10+", label: "Projects Completed" },
    { icon: Coffee, value: "200+", label: "Cups of Coffee" },
    { icon: Heart, value: "1+", label: "Years Experience" },
    { icon: Lightbulb, value: "∞", label: "Ideas Generated" },
  ];

  return (
    <>
      <Helmet>
      
          {/* Basic Meta */}
          <meta charSet="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>About – Theeran Portfolio</title>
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
      <section id="about" className="py-20 relative">
        <div className="container mx-auto px-6" ref={ref}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="max-w-6xl mx-auto"
          >
            {/* Section Header */}
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-plasma">
                About Me
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Passionate developer crafting digital experiences with modern technologies
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Profile Content */}
              <motion.div variants={itemVariants} className="space-y-6">
                <div className="prose prose-lg prose-invert max-w-none">
                  <motion.p
                    variants={itemVariants}
                    className="text-lg text-foreground leading-relaxed"
                  >
                    Hello! My name is <b>Theeran . A</b> I'm a passionate and detail-oriented full-stack web developer with hands-on experience in building dynamic, responsive, and user-centric web applications. My journey in tech began with curiosity and has evolved into a mission to craft clean, scalable, and high-performing solutions across the stack.
                  </motion.p>

                  <motion.p
                    variants={itemVariants}
                    className="text-lg text-foreground leading-relaxed mt-3"
                  >
                    I specialize in React.js, Java, Spring Boot, and MySQL, and have also worked with ASP.NET Web API, giving me a well-rounded understanding of both frontend and backend technologies. I enjoy developing intuitive UIs with frameworks like Ant Design, as well as designing secure RESTful APIs and optimizing databases.
                  </motion.p>
                </div>

                <motion.div variants={itemVariants} className="space-y-4">
                  <h3 className="text-2xl font-semibold text-gradient-neon mb-4">
                    What I Do Best
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Frontend Development using React.js, HTML, CSS, and JavaScript",
                      "Backend Development with Java, Spring Boot, and ASP.NET Web API (C#)",
                      "Database Design & Management with MySQL and Microsoft SQL Server",
                      "Version Control & Collaboration using GitHub and GitLab",
                      "Building and Integrating RESTful APIs",
                      "Deployment & Maintenance of live web applications"
                    ].map((skill, index) => (
                      <motion.li
                        key={skill}
                        variants={itemVariants}
                        className="flex items-center space-x-3"
                      >
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span className="text-foreground">{skill}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>

              {/* Profile Image & Stats */}
              <motion.div variants={itemVariants} className="space-y-8">
                {/* Profile Image Placeholder */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative w-80 h-80 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-border/50 backdrop-blur-sm overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-50" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl text-primary/50 font-mono"><img src={MyImage} alt="Image" /></div>
                  </div>
                  <div className="absolute inset-0 border-2 border-primary/20 rounded-2xl animate-pulse-slow" />
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      variants={itemVariants}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 text-center hover:border-primary/50 transition-all duration-300 hover:glow-cyan"
                    >
                      <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                      <div className="text-2xl font-bold text-gradient-neon mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;