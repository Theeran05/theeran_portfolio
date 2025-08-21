import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import { motion } from "framer-motion";
import { useRef } from "react";
import * as THREE from "three";
import { Helmet } from "react-helmet";

const AnimatedSphere = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={2.5}>
        <icosahedronGeometry args={[1, 4]} />
        <meshStandardMaterial
          color="#00CCFF"
          transparent
          opacity={0.8}
          wireframe={false}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
    </Float>
  );
};

const Hero3D = () => {
  return (
    <>
    <Helmet>
                  {/* Basic Meta */}
          <meta charSet="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>MHome</title>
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
    
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 -z-10">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 75 }}
          gl={{ antialias: true, alpha: true }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={1.2} color="#00CCFF" />
          <directionalLight position={[-10, -10, -10]} intensity={0.8} color="#B347D9" />
          <AnimatedSphere />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI}
            minPolarAngle={0}
          />
        </Canvas>
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          {/* <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl font-bold mb-6 text-gradient-neon"
          >
            Welcome to My
            <br />
            <span className="text-gradient-aurora">Digital Universe</span>
          </motion.h1> */}
          {/* <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight antialiased text-gradient-neon"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Welcome to My
            <br />
            <span className="text-gradient-aurora">Digital Universe</span>
          </motion.h1> */}
          <motion.h1
            className="mt-16 text-4xl sm:mt-0 sm:text-5xl md:text-7xl font-bold mb-6 leading-tight antialiased text-gradient-neon text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Welcome to My
            <br />
            <span className="text-gradient-aurora">Portfolio Webside</span>
          </motion.h1>



          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            Full-Stack Web Developer
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg glow-cyan hover:glow-intense transition-all duration-300"
              onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View My Work
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-primary text-primary rounded-lg font-semibold text-lg hover:bg-primary/10 transition-all duration-300"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get In Touch
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-16"
          >
            <p className="text-sm text-muted-foreground mb-4">Scroll to explore</p>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-primary rounded-full mx-auto flex justify-center"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-3 bg-primary rounded-full mt-2"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Tech Stack Icons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-10 hidden lg:block"
      >
        <div className="flex flex-col space-y-4">
          {["React", "ASP.Net Web API", "Spring boot", "Mysql","SQL Server"].map((tech, index) => (
            <motion.div
              key={tech}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.5 + index * 0.1 }}
              whileHover={{ scale: 1.1, x: 5 }}
              className="px-3 py-2 bg-card/50 backdrop-blur-sm border border-border rounded-lg text-sm font-mono text-primary"
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
    </>
  );
};

export default Hero3D;