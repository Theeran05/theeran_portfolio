import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, Server, Globe } from "lucide-react";
import { Helmet } from "react-helmet";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const skillCategories = [
    {
      title: "Backend",
      icon: Server,
      color: "from-green-400 to-emerald-400",
      skills: [
        { name: "Java", level: 90 },
        { name: "Spring Boot", level: 88 },
        { name: "Spring Data JPA & Hibernate", level: 85 },
        { name: "Spring MVC", level: 82 },
        { name: "RESTful APIs & API Migration", level: 90 },
        { name: "Microservices", level: 75 },
      ],
    },
    {
      title: "Database & Performance",
      icon: Database,
      color: "from-purple-400 to-pink-400",
      skills: [
        { name: "Oracle Database", level: 88 },
        { name: "MySQL", level: 82 },
        { name: "SQL Tuning & Query Optimization", level: 88 },
        { name: "Database Indexing", level: 85 },
      ],
    },
    {
      title: "Frontend",
      icon: Code2,
      color: "from-blue-400 to-cyan-400",
      skills: [
        { name: "React JS", level: 75 },
        { name: "HTML5 & CSS3", level: 80 },
        { name: "Bootstrap", level: 80 },
        { name: "jQuery", level: 70 },
      ],
    },
    {
      title: "Tools & Platforms",
      icon: Globe,
      color: "from-orange-400 to-red-400",
      skills: [
        { name: "Git", level: 85 },
        { name: "Maven", level: 85 },
        { name: "Postman & Swagger", level: 88 },
        { name: "JMeter", level: 80 },
        { name: "Eclipse", level: 85 },
      ],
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

  const categoryVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const getSkillVariants = (level: number) => ({
    hidden: { width: "0%" },
    visible: {
      width: `${level}%`,
      transition: { duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  });

  return (

    <>
      <Helmet>
        {/* Basic Meta */}
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Skills page</title>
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

      <section id="skills" className="py-20 relative">
        <div className="container mx-auto px-6" ref={ref}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="max-w-7xl mx-auto"
          >
            {/* Section Header */}
            <motion.div variants={categoryVariants} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-plasma">
                Skills & Expertise
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Technologies and tools I use to bring ideas to life
              </p>
            </motion.div>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skillCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.title}
                  variants={categoryVariants}
                  whileHover={{ y: -5 }}
                  className="bg-card/30 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:glow-cyan"
                >
                  {/* Category Header */}
                  <div className="flex items-center mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color} mr-4`}>
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gradient-neon">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-foreground">
                            {skill.name}
                          </span>
                          <span className="text-xs text-muted-foreground font-mono">
                            {skill.level}%
                          </span>
                        </div>

                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: "0%" }}
                            animate={isInView ? { width: `${skill.level}%` } : { width: "0%" }}
                            transition={{ duration: 1, delay: 0.3 + skillIndex * 0.1 }}
                            className={`h-full bg-gradient-to-r ${category.color} rounded-full relative`}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
                          </motion.div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Additional Info */}
            <motion.div
              variants={categoryVariants}
              className="mt-16 text-center"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                {[
                  { number: "2+", text: "Years of Experience" },
                  { number: "50+", text: "APIs Migrated to REST" },
                  { number: "50-70%", text: "API Performance Improvement" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.text}
                    variants={categoryVariants}
                    whileHover={{ scale: 1.05 }}
                    className="bg-card/20 backdrop-blur-sm border border-border/30 rounded-xl p-6"
                  >
                    <div className="text-3xl font-bold text-gradient-neon mb-2">
                      {stat.number}
                    </div>
                    <div className="text-muted-foreground">{stat.text}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Skills;