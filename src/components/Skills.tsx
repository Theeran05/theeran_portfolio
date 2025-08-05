import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, Palette, Server, Globe, Smartphone } from "lucide-react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const skillCategories = [
    {
      title: "Frontend",
      icon: Code2,
      color: "from-blue-400 to-cyan-400",
      skills: [
        { name: "React/Next.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Vue.js", level: 85 },
        { name: "Tailwind CSS", level: 92 },
        { name: "Three.js", level: 80 },
        { name: "Framer Motion", level: 88 },
      ],
    },
    {
      title: "Backend",
      icon: Server,
      color: "from-green-400 to-emerald-400",
      skills: [
        { name: "Node.js", level: 92 },
        { name: "Express.js", level: 90 },
        { name: "Python/Django", level: 85 },
        { name: "GraphQL", level: 82 },
        { name: "REST APIs", level: 95 },
        { name: "Microservices", level: 78 },
      ],
    },
    {
      title: "Database",
      icon: Database,
      color: "from-purple-400 to-pink-400",
      skills: [
        { name: "PostgreSQL", level: 90 },
        { name: "MongoDB", level: 88 },
        { name: "Redis", level: 82 },
        { name: "MySQL", level: 85 },
        { name: "Prisma", level: 87 },
        { name: "Supabase", level: 90 },
      ],
    },
    {
      title: "DevOps",
      icon: Globe,
      color: "from-orange-400 to-red-400",
      skills: [
        { name: "Docker", level: 85 },
        { name: "AWS", level: 80 },
        { name: "Vercel", level: 92 },
        { name: "GitHub Actions", level: 88 },
        { name: "Nginx", level: 75 },
        { name: "Linux", level: 85 },
      ],
    },
    {
      title: "Design",
      icon: Palette,
      color: "from-yellow-400 to-orange-400",
      skills: [
        { name: "Figma", level: 85 },
        { name: "UI/UX Design", level: 80 },
        { name: "Responsive Design", level: 95 },
        { name: "Animation", level: 88 },
        { name: "Prototyping", level: 82 },
        { name: "Accessibility", level: 85 },
      ],
    },
    {
      title: "Mobile",
      icon: Smartphone,
      color: "from-indigo-400 to-purple-400",
      skills: [
        { name: "React Native", level: 85 },
        { name: "Expo", level: 88 },
        { name: "Capacitor", level: 80 },
        { name: "PWA", level: 90 },
        { name: "App Store", level: 75 },
        { name: "Push Notifications", level: 82 },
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
                { number: "5+", text: "Years of Experience" },
                { number: "50+", text: "Projects Completed" },
                { number: "20+", text: "Technologies Mastered" },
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
  );
};

export default Skills;