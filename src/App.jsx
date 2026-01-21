import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  Download,
} from "lucide-react";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume", isExternal: true },
];

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const skills = [
    {
      category: "Frontend",
      items: [
        "React",
        "JavaScript",
        "TypeScript",
        "Next.js",
        "Single Page Applications(SPA)",
        "HTML5",
        "CSS3",
      ],
    },
    {
      category: "Styling",
      items: [
        "Tailwind CSS",
        "Bootstrap",
        "Materialize",
        "PostCSS",
        "CSS Grid",
        "Flexbox",
      ],
    },
    {
      category: "Backend",
      items: [
        "Python",
        "Django",
        "Express.js",
        "Node.js",
        "MongoDB",
        "PostgreSQL",
        "TypeORM",
        "AWS",
      ],
    },
    {
      category: "AI",
      items: [
        "Open AI API",
        "Anthropic Claude API",
        "Ollama",
        "HuggingFace",
        "RAG",
        "Prompt Engineering",
        "AI Agents",
      ],
    },
    {
      category: "API & Integration",
      items: [
        "OAuth",
        "JWT",
        "GraphQL",
        "Rate Limiting",
        "Third-Party Integrations",
      ],
    },
    {
      category: "Tools",
      items: [
        "Git",
        "VS Code",
        "GitHub",
        "Docker",
        "ESLint",
        "Postman",
        "Netlify",
        "Vercel",
        "Heroku",
        "Webpack",
        "Vite",
        "NPM",
        "Yarn",
      ],
    },
  ];

  const experiences = [
    {
      title: "Software Engineer",
      company: "Freelance",
      period: "2024 - Present",
      description:
        "Worked with clients to design and develop responsive websites and portfolios, ensuring user-friendly interfaces and optimal performance. Collaborated with fellow developers on application builds, contributing to both frontend and backend functionality using modern frameworks, APIs, and cloud deployment tools.",
    },
    {
      title: "Software Engineer Bootcamp Fellow",
      company: "General Assembly",
      period: "March 2024 -  June 2024",
      description:
        "Full-stack software engineering immersive student in an intensive, 12-week, 480+ hour program focused on product development fundamentals, object-oriented programming, MVC frameworks, data modeling, and team collaboration strategies. Built projects utilizing the most indemand languages and frameworks.",
    },
    {
      title: "Tech Supervisor and Various Camera Department Roles",
      company: "Freelance Television Production",
      period: "2012 - 2025",
      description:
        "Tasked with overseeing a team and managing all camera and tech equipment on set, while simultaneously being the lead troubleshooter in a fast-paced, high-stakes environment. Reimagined workflow to enhance teamwork, efficiency, and effectiveness resulting in a well-oiled department. Earned over 100 show credits, honing skills in troubleshooting, teamwork, attention to detail, and a relentless passion for solving complex problems.",
    },
  ];

  const projects = [
    {
      title: "Fresh Family Photo",
      description:
        "Photography job platform single page app made in React.  Users can create job posts as a job poster or apply as a photographer. Dynamic user interface and functionality based on user type.",
      technologies: [
        "React",
        "MongoDB",
        "Express",
        "NodeJs",
        "Heroku",
        "Token-Based Auth",
        "AWS S3",
      ],
      link: "https://fresh-family-photo.onrender.com/",
      github: "https://github.com/chadbanghart/fresh-family-photo",
    },
    {
      title: "InsightInk",
      description:
        "A dynamic journaling web app made using Django to suit anyone's journaling needs. People can create multiple journals, multiple entries per journal, and view entries displayed dynamically based on the template chosen. Collaborated with team member from start to finish. Deployed on heroku using gunicorn.",
      technologies: [
        "Python",
        "Django",
        "Materialize",
        "AWS S3",
        "Heroku",
        "HTML",
        "gunicorn",
      ],
      link: "https://insightink-3q12.onrender.com/",
      github: "https://github.com/chadbanghart/insightink",
    },
    {
      title: "Food Inventory",
      description:
        "A full stack app that aids users in tracking their food inventory at home. Multiple tracking properties, sorting functionality, and expiration tracking to aid the user in keeping their food inventory fresh, organized, and full.",
      technologies: [
        "MongoDB",
        "Express",
        "NodeJs",
        "OAuth 2.0",
        "BootStrap",
        "Heroku",
      ],
      link: "https://food-inventory.onrender.com/",
      github: "https://github.com/chadbanghart/food-inventory",
    },
    {
      title: "Blackjack",
      description:
        "A web browser Blackjack game. Double down, dealer messaging, wagering, and buy back-in features. Created using vanilla javascript.",
      technologies: ["Javascript", "HTML", "CSS/Flexbox/Grid", "GitHub Pages"],
      link: "https://chadbanghart.github.io/blackjack/",
      github: "https://github.com/chadbanghart/blackjack",
    },
    {
      title: "Kathy's Crafts",
      description:
        "A website I created for a client used as a business page to help showcase her craft and inform potential clients of her work.",
      technologies: ["Next.js", "TailwindCSS"],
      link: "https://kathyscrafts.netlify.app",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems
        .filter((item) => !item.isExternal)
        .map((item) => item.id);
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const handleResumeClick = () => {
    window.open(
      "https://docs.google.com/document/d/1aOp45vi9hBbFw8d_Cu3lNr0SHys7fdd2/edit?usp=sharing&ouid=108616954479614005393&rtpof=true&sd=true",
      "_blank"
    );
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-950 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-md z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-xl font-bold bg-gradient-to-r from-amber-300 to-emerald-300 bg-clip-text text-transparent">
              Chad Banghart
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={
                    item.isExternal
                      ? handleResumeClick
                      : () => scrollToSection(item.id)
                  }
                  className={`hover:text-emerald-300 transition-colors duration-200 ${
                    activeSection === item.id ? "text-emerald-300" : "text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-emerald-300"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/40 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={
                    item.isExternal
                      ? handleResumeClick
                      : () => scrollToSection(item.id)
                  }
                  className="block px-3 py-2 text-white hover:text-emerald-300 transition-colors duration-200 w-full text-left"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Home Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center pt-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-amber-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
            Chad Banghart
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Full-Stack Software Engineer
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Creating beautiful, responsive web experiences with modern
            technologies and clean code.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection("projects")}
              className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-amber-500 rounded-lg hover:from-emerald-600 hover:to-amber-600 transition-all duration-200 font-semibold"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="px-8 py-3 border border-white/20 rounded-lg hover:bg-white/10 transition-all duration-200 font-semibold"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-amber-300 to-emerald-300 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-300 mb-6">
                I am a full-stack software engineer with a passion for building
                clean, efficient, and user-focused applications. After over a
                decade working in the fast-paced, high-pressure world of
                television production as a tech supervisor and camera
                specialist, I have transitioned into software
                engineering—bringing with me a proven ability to troubleshoot
                complex problems, adapt quickly, and lead teams under tight
                deadlines.
              </p>

              <p className="text-lg text-gray-300 mb-6">
                My experience in production taught me to think on my feet,
                communicate clearly, and work seamlessly with diverse
                teams—skills that now enhance my work in designing, developing,
                and deploying full-stack solutions. Whether collaborating with
                clients to create responsive websites and portfolios or
                contributing to larger application builds, I bring a combination
                of technical expertise, creative problem-solving, and a
                relentless drive for delivering high-quality results.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-gray-400">
                  <Mail size={20} />
                  <span>ChadBanghartCode@Gmail.com</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin size={20} />
                  <span>Los Angeles, CA</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-emerald-500/20 to-amber-500/20 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
              <h3 className="text-2xl font-semibold mb-4">Quick Facts</h3>
              <ul className="space-y-3 text-gray-300">
                <li>
                  • Full-stack software engineer with expertise in React,
                  Node.js, Express.js, and modern JavaScript
                </li>
                <li>
                  • 10+ years in television production as a tech supervisor and
                  camera specialist, now transitioned into software engineering
                </li>
                <li>
                  • Proven strengths in troubleshooting, teamwork, leadership,
                  and thriving in high-pressure environments
                </li>
                <li>
                  • Passionate about creating responsive, user-focused
                  applications
                </li>
                <li>
                  • Committed to continuous learning and adapting to new
                  technologies
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-amber-300 to-emerald-300 bg-clip-text text-transparent">
            Skills
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skillGroup, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 rounded-xl backdrop-blur-sm border border-white/10 hover:border-emerald-400/30 transition-all duration-200"
              >
                <h3 className="text-xl font-semibold mb-4 text-emerald-300">
                  {skillGroup.category}
                </h3>
                <ul className="space-y-2">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-gray-300">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-amber-300 to-emerald-300 bg-clip-text text-transparent">
            Experience
          </h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-slate-800/50 to-slate-900/50 p-8 rounded-xl backdrop-blur-sm border border-white/10 hover:border-emerald-400/30 transition-all duration-200"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">
                      {exp.title}
                    </h3>
                    <p className="text-emerald-300 text-lg">{exp.company}</p>
                  </div>
                  <span className="text-gray-400 text-sm mt-2 md:mt-0">
                    {exp.period}
                  </span>
                </div>
                <p className="text-gray-300">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-amber-300 to-emerald-300 bg-clip-text text-transparent">
            Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 rounded-xl backdrop-blur-sm border border-white/10 hover:border-emerald-400/30 transition-all duration-200 group"
              >
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-emerald-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-col gap-2">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-emerald-300 hover:text-emerald-200 transition-colors"
                    >
                      View Project <ExternalLink size={16} />
                    </a>
                  )}
                  {project.github && project.github !== "#" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-emerald-300 hover:text-emerald-200 transition-colors"
                    >
                      View GitHub Repo <Github size={16} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black/40 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-gray-400">
                © 2025 Chad Banghart. All rights reserved.
              </p>
            </div>
            <div className="flex space-x-6">
              <a
                href="https://github.com/chadbanghart"
                target="_blank"
                className="text-gray-400 hover:text-emerald-300 transition-colors"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/chad-banghart-code/"
                target="_blank"
                className="text-gray-400 hover:text-emerald-300 transition-colors"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:chadbanghartcode@gmail.com"
                className="text-gray-400 hover:text-emerald-300 transition-colors"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
