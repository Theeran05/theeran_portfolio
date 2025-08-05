import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Coffee, Heart, Lightbulb } from "lucide-react";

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
    { icon: Code, value: "50+", label: "Projects Completed" },
    { icon: Coffee, value: "1000+", label: "Cups of Coffee" },
    { icon: Heart, value: "5+", label: "Years Experience" },
    { icon: Lightbulb, value: "∞", label: "Ideas Generated" },
  ];

  return (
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
                  Hello! I'm a passionate full-stack developer with a love for creating 
                  innovative digital solutions. My journey in tech started with curiosity 
                  and has evolved into a career dedicated to building exceptional user 
                  experiences.
                </motion.p>
                
                <motion.p
                  variants={itemVariants}
                  className="text-lg text-foreground leading-relaxed"
                >
                  I specialize in React, Node.js, and modern web technologies, always 
                  staying at the forefront of industry trends. When I'm not coding, 
                  you'll find me exploring new technologies, contributing to open source, 
                  or mentoring aspiring developers.
                </motion.p>
              </div>

              <motion.div variants={itemVariants} className="space-y-4">
                <h3 className="text-2xl font-semibold text-gradient-neon mb-4">
                  What I Do Best
                </h3>
                <ul className="space-y-3">
                  {[
                    "Frontend Development with React & TypeScript",
                    "Backend Development with Node.js & Express",
                    "Database Design & Optimization",
                    "UI/UX Design & Prototyping",
                    "DevOps & Cloud Architecture",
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
                  <div className="text-6xl text-primary/50 font-mono">{"< />"}</div>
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
  );
};

export default About;