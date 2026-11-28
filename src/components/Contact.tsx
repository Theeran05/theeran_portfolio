import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, MessageSquare, Send, User, MapPin, Phone, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Helmet } from "react-helmet";
import axios from "axios";
import emailjs from "emailjs-com"; // Import EmailJS

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "theeran274@gmail.com",
      link: "mailto:hello@yourname.dev",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 7094636588",
      link: "tel:+917094636588",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Puducherry, India",
      link: "#",
    },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setIsSubmitting(true);

  //   // Simulate form submission
  //   await new Promise(resolve => setTimeout(resolve, 2000));

  //   toast({
  //     title: "Message sent successfully!",
  //     description: "Thank you for reaching out. I'll get back to you soon.",
  //   });

  //   setFormData({ name: "", email: "", subject: "", message: "" });
  //   setIsSubmitting(false);
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await emailjs.send(
        "service_3wc0vn9",     // 🔑 from EmailJS
        "template_4q272yw",    // 🔑 from EmailJS
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        "e2cJVXbzaiLfLaMC2"      // 🔑 from EmailJS
      );

      if (result.text === "OK") {
        toast({
          title: "Message sent successfully! 🎉",
          description:
            "Thank you for reaching out. I'll get back to you soon.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch (error: any) {
      toast({
        title: "Error sending message ❌",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
      console.error("EmailJS Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };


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

  return (
    <>
      <Helmet>
        {/* Basic Meta */}
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Theeran Portfolio – Full Stack Developer | React & TypeScript Expert</title>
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
      <section id="contact" className="py-20 relative">
        <div className="container mx-auto px-6" ref={ref}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="max-w-6xl mx-auto"
          >
            {/* Section Header */}
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-aurora">
                Let's Connect
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Have a project in mind? Let's discuss how we can work together to bring your ideas to life.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div variants={itemVariants}>
                <div className="bg-card/30 backdrop-blur-sm border border-border/50 rounded-2xl p-8 hover:border-primary/50 transition-all duration-300">
                  <h3 className="text-2xl font-semibold mb-6 text-gradient-neon flex items-center">
                    <MessageSquare className="w-6 h-6 mr-3" />
                    Send a Message
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium flex items-center">
                          <User className="w-4 h-4 mr-2" />
                          Name
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="bg-background/50 border-border/50 focus:border-primary"
                          placeholder="Your name"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium flex items-center">
                          <Mail className="w-4 h-4 mr-2" />
                          Email
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="bg-background/50 border-border/50 focus:border-primary"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium">
                        Subject
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="bg-background/50 border-border/50 focus:border-primary"
                        placeholder="What's this about?"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="bg-background/50 border-border/50 focus:border-primary resize-none"
                        placeholder="Tell me about your project..."
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground glow-cyan"
                    >
                      {isSubmitting ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                        />
                      ) : (
                        <Send className="w-5 h-5 mr-2" />
                      )}
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </div>
              </motion.div>

              {/* Contact Info */}
              <motion.div variants={itemVariants} className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold mb-6 text-gradient-plasma">
                    Get in Touch
                  </h3>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    I'm always open to discussing new opportunities, creative projects,
                    or just having a friendly chat about technology and development.
                  </p>
                </div>

                {/* Contact Info Cards */}
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <motion.a
                      key={info.title}
                      href={info.link}
                      variants={itemVariants}
                      whileHover={{ x: 5, scale: 1.02 }}
                      className="flex items-center p-4 bg-card/30 backdrop-blur-sm border border-border/50 rounded-xl hover:border-primary/50 transition-all duration-300 hover:glow-cyan group"
                    >
                      <div className="p-3 rounded-xl bg-primary/10 text-primary mr-4 group-hover:bg-primary/20 transition-colors">
                        <info.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{info.title}</div>
                        <div className="text-sm text-muted-foreground">{info.value}</div>
                      </div>
                    </motion.a>
                  ))}
                </div>

                {/* Resume Download */}
                <motion.div
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-xl p-6 text-center"
                >
                  <h4 className="text-lg font-semibold mb-3 text-gradient-neon">
                    Interested in my experience?
                  </h4>
                  <p className="text-muted-foreground mb-4">
                    Download my resume to see my full background and qualifications.
                  </p>
                  <Button
                    variant="outline"
                    className="border-primary/50 text-primary hover:bg-primary/10"
                    asChild
                  >
                    <a
                      href="/Resume_PDF/Theeran_A_Java_Backend_Developer_Resume.pdf"
                      download="Theeran_A_Resume.pdf"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Resume
                    </a>
                  </Button>
                </motion.div>

                {/* Response Time */}
                <motion.div
                  variants={itemVariants}
                  className="bg-card/20 backdrop-blur-sm border border-border/30 rounded-xl p-4 text-center"
                >
                  <div className="text-sm text-muted-foreground">
                    Average response time: <span className="text-primary font-medium">24 hours</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Contact;