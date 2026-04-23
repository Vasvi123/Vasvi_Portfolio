import { useState, useEffect } from 'react';
import ExperienceCard from './components/ExperienceCard';
import ProjectCard from './components/ProjectCard';
import { FaGithub, FaLinkedin } from "react-icons/fa";
import './App.css';

function App() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);
  

  return (
    <div className="app-wrapper">
      <div 
        className="spotlight" 
        style={{ '--x': `${coords.x}px`, '--y': `${coords.y}px` }} 
      />

      <div className="layout-container">
        {/* LEFT COLUMN: Fixed/Sticky */}
        <header className="side-header">
          <div className="header-content">
            <div>
              <h1 className="name">Vasvi Chopra</h1>
              <h2 className="role">B.Tech CSE Student | Aspiring Software Engineer</h2>
              <p className="bio">B.Tech Computer Science student and aspiring software engineer with hands-on experience in 
                full-stack web development and data analytics. Built accessible, impact-driven applications using React, 
                Node.js, SQL, and Firebase, along with analytics dashboards using Python, SQL, Excel, and Power BI. 
                </p>
              
                <nav className="main-nav">
                  <a href="#about" className="nav-link">
                    <span className="line"></span> ABOUT
                  </a>
                 <a href="#skills" className="nav-link">
                   <span className="line"></span> SKILLS
                 </a>
                 <a href="#experience" className="nav-link">
                    <span className="line"></span> EXPERIENCE
                 </a>
                 <a href="#projects" className="nav-link">
                    <span className="line"></span> PROJECTS
                 </a>
              </nav>

            </div>

            <div className="social-links">
  <a
    href="https://github.com/Vasvi123"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
  >
    <FaGithub size={28} />
  </a>

  <a
    href="https://www.linkedin.com/in/vasvi-chopra-409750295"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
  >
    <FaLinkedin size={28} />
  </a>
</div>
          </div>
        </header>

        {/* RIGHT COLUMN: Scrollable */}
        <main className="main-content">
          <section id="about" className="section">
          <h3 className="section-title">About</h3>
          <p>
  I’m a <span className="highlight">third-year B.Tech Computer Science student</span> with a strong interest in 
  <span className="highlight"> software development</span> and 
  <span className="highlight"> data analytics</span>. I enjoy building practical, 
  user-focused applications and data-driven solutions that solve real-world problems.
</p>

<p>
  I have hands-on experience in 
  <span className="highlight"> full-stack web development</span> using 
  <span className="highlight"> React, Node.js, Express, SQL, and Firebase</span>. 
  I’ve built projects ranging from 
  <span className="highlight"> accessibility-first platforms</span> to 
  service marketplaces and sustainability applications.
</p>

<p>
  Alongside development, I’ve worked extensively with 
  <span className="highlight"> data analytics tools</span> such as 
  <span className="highlight"> Python, SQL, Excel, and Power BI</span>, creating 
  interactive dashboards for domains like 
  <span className="highlight"> credit risk, supply chain, and HR analytics</span>. 
  These projects strengthened my skills in 
  <span className="highlight"> data cleaning, exploratory data analysis (EDA), KPI tracking, and visualization</span>.
</p>

<p>
  I’m currently exploring 
  <span className="highlight"> machine learning concepts</span> and continuously 
  improving my 
  <span className="highlight"> problem-solving and system design</span> skills. 
  I’m motivated by learning, collaboration, and building technology that creates 
  <span className="highlight"> meaningful real-world impact</span>.
</p>

          </section>

          <section id="skills" className="section">
  <h3 className="section-title">Skills</h3>

  <div className="skills-group">
    <h4 className="skills-heading">Programming Languages</h4>
    <ul className="skills-list">
      <li>C</li>
      <li>C++</li>
      <li>Java</li>
      <li>Python</li>
      <li>JavaScript</li>
      <li>SQL</li>
    </ul>
  </div>

  <div className="skills-group">
    <h4 className="skills-heading">Web & Backend</h4>
    <ul className="skills-list">
      <li>React.js</li>
      <li>Node.js</li>
      <li>Express.js</li>
      <li>HTML</li>
      <li>CSS</li>
      <li>Firebase</li>
      <li>MySQL</li>
    </ul>
  </div>

  <div className="skills-group">
    <h4 className="skills-heading">Data & Analytics</h4>
    <ul className="skills-list">
      <li>Python (EDA)</li>
      <li>Power BI</li>
      <li>Excel</li>
      <li>Pandas</li>
      <li>NumPy</li>
    </ul>
  </div>

  <div className="skills-group">
    <h4 className="skills-heading">Tools</h4>
    <ul className="skills-list">
      <li>Git & GitHub</li>
      <li>VS Code</li>
      <li>Figma</li>
      <li>Jupyter Notebook</li>
    </ul>
  </div>
</section>

          <section id="experience" className="section">
          <h3 className="section-title">Experience</h3>
          <ExperienceCard 
            period="June 2025 - July 2025"
            title="Software Developer Intern"
            company="Novel Patterns Pvt. Ltd."
            description="Built a cross-platform KYC and loan app using React and Cloudinary, reducing onboarding time by 70%.
            Designed responsive UIs with stateful widgets, which improved usability and user retention. Collaborated in 
            Agile teams to ship features 30% faster using Git-based CI/CD workflows."
            skills={['React.js', 'JavaScript', 'CSS', 'Cloudinary Integration', 'Git']}
            certificateLink="https://drive.google.com/drive/folders/1iZAQM4dcyS1hFtujrnCQJd9eARqDTg3L?usp=sharing"
          />
            {/* Add more cards here */}
          </section>

          <section id="projects" className="section">
                <h3 className="section-title">Projects</h3>
                <ProjectCard 
                  title="NeuroVerse – Neurodiversity Support Platform"
                  description="An accessibility-focused platform for neurodivergent users with ADHD, SPD, Dyscalculia, and Alexithymia tools using voice APIs, flashcards, and journaling."
                  link="https://neuro-verse-n7t1.vercel.app/"
                  tags={['React', 'Firebase', 'Web Speech API', 'JavaScript', 'CSS']}
            />

            <ProjectCard 
               title="Sakhi – Rural Empowerment Platform"
               description="A full-stack platform enabling rural women to list services online with role-based authentication, bookings, and file uploads."
               link="https://sakhi-rust.vercel.app/"
               tags={['React', 'Node.js', 'Express', 'MySQL', 'Firebase']}
            />
  <ProjectCard 
    title="EcoFoot – Carbon Tracker"
    description="A sustainability platform to estimate carbon and waste footprints with voice input, spoken results, and downloadable eco reports."
    link="https://eco-foot.vercel.app/"
    tags={['React', 'Node.js', 'Express', 'Firebase', 'Web Speech API']}
  />

  <ProjectCard 
    title="Credit Risk Analytics Dashboard"
    description="Data analytics dashboard analyzing customer credit risk using EDA, SQL queries, and interactive Power BI visualizations."
    link="https://github.com/Vasvi123/Credit-Risk-Analytics.git"
    tags={['Python', 'SQL', 'Excel', 'Power BI']}
  />

  <ProjectCard 
    title="Supply Chain Analytics Dashboard"
    description="Analytics solution to monitor supply chain efficiency, shipment delays, and supplier reliability using SQL and Power BI."
    link="https://github.com/Vasvi123/Supply-Chain-Analysis.git"
    tags={['Python', 'SQL', 'Excel', 'Power BI']}
  />

  <ProjectCard 
    title="HR Analytics Dashboard"
    description="HR analytics project focused on attrition, retention, and workforce distribution with data-driven insights."
    link="https://github.com/Vasvi123/HR-Analytics.git"
    tags={['Python', 'SQL', 'Excel', 'Power BI']}
  />
</section>

        </main>
      </div>
    </div>
  );
}

export default App;