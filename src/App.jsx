import React from 'react';
import './App.css';
import { motion } from 'framer-motion';
import { FaLinkedin, FaPhone, FaEnvelope, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { ChevronDown, Sun, Moon } from 'lucide-react';

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const projectContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const projectVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
  hover: { scale: 1.02, y: -8 },
};

const skillItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

function App() {
  const [isDarkMode, setIsDarkMode] = React.useState(true);

  React.useEffect(() => {
    // Check for saved theme preference or default to dark mode
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    }
  }, []);

  React.useEffect(() => {
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      {/* Progress Bar */}
      <div className="progress"></div>

      {/* Theme Toggle Button */}
      <motion.button
        className="theme-toggle"
        onClick={toggleTheme}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
      >
        <motion.div
          key={isDarkMode ? 'dark' : 'light'}
          initial={{ rotate: -180, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 180, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </motion.div>
      </motion.button>

      {/* Hero Header */}
      <header className="header">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.img 
            src="https://avatars.githubusercontent.com/u/125945752?v=4" 
            alt="Aditya Burman Profile" 
            className="profile-pic"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
          />
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Aditya Burman
          </motion.h1>
          
          <motion.p 
            className="subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Software Developer | Frontend Enthusiast
          </motion.p>

          <motion.div 
            className="social-links"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <a href="https://linkedin.com/in/aditya-burman22" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://github.com/burmanaditya" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="mailto:burman.aditya22@gmail.com">
              <FaEnvelope />
            </a>
          </motion.div>

          <nav className="nav">
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a>
            <a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }}>Skills</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}>Projects</a>
            <a href="#education" onClick={(e) => { e.preventDefault(); scrollToSection('education'); }}>Education</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
          </nav>

          <motion.div 
            className="scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <ChevronDown className="scroll-arrow" />
          </motion.div>
        </motion.div>
      </header>

      {/* About Section */}
      <motion.section
        id="about"
        className="section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2>About Me</h2>
        <p>
          I'm a passionate software developer with expertise in C++, Python, and React.js. I specialize in creating scalable applications, 
          analyzing complex data sets, and building engaging user interfaces. With a strong foundation in data analysis and web development, 
          I'm committed to delivering high-quality solutions that make a real impact.
        </p>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        id="skills"
        className="section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2>Skills</h2>
        <div className="skills-grid">
          <motion.div className="skill-category">
            <h3>Programming Languages</h3>
            <div className="skill-tags">
              {['C++', 'Python', 'JavaScript', 'SQL'].map((skill, index) => (
                <motion.span 
                  key={skill}
                  className="skill-tag primary"
                  variants={skillItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div className="skill-category">
            <h3>Frontend Development</h3>
            <div className="skill-tags">
              {['React.js', 'HTML5', 'CSS3', 'Bootstrap'].map((skill, index) => (
                <motion.span 
                  key={skill}
                  className="skill-tag secondary"
                  variants={skillItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div className="skill-category">
            <h3>Data & Analytics</h3>
            <div className="skill-tags">
              {['Pandas', 'NumPy', 'PowerBI', 'MySQL', 'Excel'].map((skill, index) => (
                <motion.span 
                  key={skill}
                  className="skill-tag accent"
                  variants={skillItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div className="skill-category">
            <h3>Backend & Tools</h3>
            <div className="skill-tags">
              {['Express.js', 'MongoDB', 'Django', 'GitHub'].map((skill, index) => (
                <motion.span 
                  key={skill}
                  className="skill-tag neutral"
                  variants={skillItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        id="projects"
        className="section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2>Featured Projects</h2>
        <motion.div
          className="projects-list"
          variants={projectContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div
            className="project"
            variants={projectVariants}
            whileHover="hover"
          >
            <div className="project-image-container">
              <img
                src="https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Movie Recommendation System"
                className="project-img"
              />
              <div className="project-overlay">
                <FaExternalLinkAlt />
              </div>
            </div>
            <div className="project-content">
              <h3>Movie Recommendation System</h3>
              <p>Personalized movie recommendation system using Python and KNN algorithm with IMDb dataset. Features interactive Streamlit UI for seamless user experience.</p>
              <div className="project-tech">
                <span>Python</span>
                <span>KNN</span>
                <span>Streamlit</span>
              </div>
              <a href="https://github.com/burmanaditya/Movie-Recommendation-system" target="_blank" rel="noopener noreferrer" className="project-link">
                View on GitHub <FaGithub />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="project"
            variants={projectVariants}
            whileHover="hover"
          >
            <div className="project-image-container">
              <img
                src="https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Sorting Visualization Website"
                className="project-img"
              />
              <div className="project-overlay">
                <FaExternalLinkAlt />
              </div>
            </div>
            <div className="project-content">
              <h3>Sorting Visualization Platform</h3>
              <p>Interactive web application teaching sorting algorithms with visual demonstrations, increasing user comprehension by 30% through engaging animations.</p>
              <div className="project-tech">
                <span>JavaScript</span>
                <span>HTML5</span>
                <span>CSS3</span>
                <span>Algorithms</span>
              </div>
              <a href="https://github.com/burmanaditya/Sorting-website" target="_blank" rel="noopener noreferrer" className="project-link">
                View on GitHub <FaGithub />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="project"
            variants={projectVariants}
            whileHover="hover"
          >
            <div className="project-image-container">
              <img
                src="https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="AI Code Reviewer"
                className="project-img"
              />
              <div className="project-overlay">
                <FaExternalLinkAlt />
              </div>
            </div>
            <div className="project-content">
              <h3>AI Code Reviewer</h3>
              <p>Full-stack AI-powered code review platform using React.js, Express.js, and Google Gemini API for intelligent bug detection and code optimization.</p>
              <div className="project-tech">
                <span>React.js</span>
                <span>Express.js</span>
                <span>Gemini API</span>
                <span>AI/ML</span>
              </div>
              <a href="https://github.com/burmanaditya/AI-Code-Reviewer" target="_blank" rel="noopener noreferrer" className="project-link">
                View on GitHub <FaGithub />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="project"
            variants={projectVariants}
            whileHover="hover"
          >
            <div className="project-image-container">
              <img
                src="https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Sales Insight Dashboard"
                className="project-img"
              />
              <div className="project-overlay">
                <FaExternalLinkAlt />
              </div>
            </div>
            <div className="project-content">
              <h3>Sales Insight Dashboard</h3>
              <p>Comprehensive sales analytics dashboard using MySQL and PowerBI, improving data accuracy by 15% and reducing query time by 20%.</p>
              <div className="project-tech">
                <span>PowerBI</span>
                <span>MySQL</span>
                <span>Data Analysis</span>
                <span>SQL</span>
              </div>
              <a href="https://github.com/burmanaditya/Sales_insight" target="_blank" rel="noopener noreferrer" className="project-link">
                View on GitHub <FaGithub />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Education Section */}
      <motion.section
        id="education"
        className="section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2>Education</h2>
        <div className="education-timeline">
          <motion.div 
            className="education-item"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="education-content">
              <h3>Bachelor of Technology</h3>
              <p className="institution">University of Engineering and Management, Kolkata</p>
              <p className="details">Computer Science and Engineering • 2020-2024</p>
              <p className="grade">CGPA: 8.99</p>
            </div>
          </motion.div>
          
          <motion.div 
            className="education-item"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="education-content">
              <h3>Senior Secondary</h3>
              <p className="institution">Guru Gobind Singh Public School</p>
              <p className="details">Science (PCM) • 2017-2019</p>
              <p className="grade">Percentage: 73.3%</p>
            </div>
          </motion.div>

           <motion.div 
            className="education-item"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="education-content">
              <h3>Secondary School</h3>
              <p className="institution">Guru Gobind Singh Public School</p>
              <p className="details">General Studies • 2017</p>
              <p className="grade">Percentage: 81.7%</p>
            </div>
          </motion.div>
        </div>

        <div className="certifications-section">
          <h3>Certifications</h3>
          <div className="certification-grid">
            {[
              'Python Programming - Basic (HackerRank)',
              'SQL - Intermediate (HackerRank)', 
              'AWS Cloud Practitioner Essentials (Coursera)',
              'Full Stack Web Development Bootcamp (Udemy)'
            ].map((cert, index) => (
              <motion.div 
                key={cert}
                className="certification-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                {cert}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        id="contact"
        className="section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2>Let's Connect</h2>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <FaEnvelope />
              <a href="mailto:burman.aditya22@gmail.com">burman.aditya22@gmail.com</a>
            </div>
            <div className="contact-item">
              <FaPhone />
              <span>+91-6207962612</span>
            </div>
            <div className="contact-item">
              <FaLinkedin />
              <a href="https://www.linkedin.com/in/aditya-burman22/" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/aditya-burman22
              </a>
            </div>
            <div className="contact-item">
              <FaGithub />
              <a href="https://github.com/burmanaditya" target="_blank" rel="noopener noreferrer">
                github.com/burmanaditya
              </a>
            </div>
          </div>

          <form className="contact-form" action="https://formspree.io/f/mpwlnkyp" method="POST">
            <div className="form-group">
              <input type="text" name="name" placeholder="Your Name" required />
              <input type="email" name="email" placeholder="Your Email" required />
            </div>
            <textarea name="message" placeholder="Your Message" required></textarea>
            <motion.button 
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message
            </motion.button>
          </form>
        </div>
      </motion.section>

      <footer className="footer">
        <p> Made By Aditya Burman</p>
      </footer>
    </div>
  );
}

export default App;