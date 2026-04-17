import { useEffect } from "react";
import "./index.css";


const heroImg = "/hero.png";
const profileImg = "/profile.png";
const bendingImg = "/project-bending-machine.png";
const droneImg = "/project-drone-holder.png";
const kharalImg = "/project-kharal-machine.png";
const trolleyImg = "/project-trolley.png";
const proImg = "/pro.png";
const earImg = "/ear.png";
const watchImg = "/watch.png";
const aImg = "/a.png";
const bImg = "/b.png";

function App() {
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const counters = document.querySelectorAll(".counter");
    const fills = document.querySelectorAll(".fill");
    const tiltCards = document.querySelectorAll(".tilt-card");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("active");
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.getAttribute("data-target")) || 0;
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 30));

            const updateCounter = () => {
              current += step;
              if (current >= target) {
                counter.innerText = `${target}+`;
              } else {
                counter.innerText = current;
                requestAnimationFrame(updateCounter);
              }
            };

            updateCounter();
            counterObserver.unobserve(counter);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => counterObserver.observe(counter));

    const fillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.width = entry.target.getAttribute("data-width");
            fillObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    fills.forEach((fill) => fillObserver.observe(fill));

    tiltCards.forEach((card) => {
      const handleMouseMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 22;
        const rotateY = (centerX - x) / 22;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      };

      const handleMouseLeave = () => {
        card.style.transform =
          "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
      };

      card.addEventListener("mousemove", handleMouseMove);
      card.addEventListener("mouseleave", handleMouseLeave);

      card._handleMouseMove = handleMouseMove;
      card._handleMouseLeave = handleMouseLeave;
    });

    return () => {
      revealElements.forEach((el) => revealObserver.unobserve(el));
      counters.forEach((counter) => counterObserver.unobserve(counter));
      fills.forEach((fill) => fillObserver.unobserve(fill));

      tiltCards.forEach((card) => {
        if (card._handleMouseMove) {
          card.removeEventListener("mousemove", card._handleMouseMove);
        }
        if (card._handleMouseLeave) {
          card.removeEventListener("mouseleave", card._handleMouseLeave);
        }
      });
    };
  }, []);

  return (
    <>
      <div className="bg-animation"></div>

      <header className="navbar">
        <div className="logo">Naresh Kumar Babu</div>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#internships">Internships</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-text animate-left">
          <p className="tag">
            Mechanical Design | CAD Modeling | Design Engineer
          </p>
          <h1>Naresh Kumar Babu</h1>
          <h2>Mechanical Engineer</h2>
          <p>
            Entry-level Mechanical Engineer with strong interest in design
            engineering, CAD development, technical drafting, reverse
            engineering, and fabrication-oriented product development.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">
              View Projects
            </a>
            <a href="/resume.pdf" className="btn secondary" download>
              Download Resume
            </a>
          </div>
        </div>

        <div className="hero-image animate-right">
          <img
            src={profileImg}
            alt="Naresh Kumar Babu"
            onError={(e) => {
              e.currentTarget.alt = "Profile image failed to load";
              e.currentTarget.style.border = "3px solid red";
            }}
          />
        </div>
      </section>

      <section id="about" className="section">
        <div className="section-title reveal">
          <h2>About Me</h2>
          <p>Technically driven mechanical engineering profile</p>
        </div>

        <div className="about-grid">
          <div className="about-card reveal">
            <h3>Profile Summary</h3>
            <p>
              Mechanical engineering student with strong practical exposure in
              CAD software, modeling, drafting, design documentation,
              fabrication support, and project execution. Focused on
              concept-to-prototype workflow, component design, material
              planning, and assembly-oriented development.
            </p>
          </div>

          <div className="about-card reveal">
            <h3>Core Focus</h3>
            <ul>
              <li>3D CAD Modeling and Assembly Design</li>
              <li>Mechanical Drafting and Technical Drawings</li>
              <li>Reverse Engineering and Product Development</li>
              <li>Fabrication Support and Material Planning</li>
              <li>Design Optimization for Manufacturability</li>
            </ul>
          </div>

          <div className="about-card stats reveal">
            <div>
              <h4 className="counter" data-target="5">0</h4>
              <p>Years of CAD practice</p>
            </div>
            <div>
              <h4 className="counter" data-target="5">0</h4>
              <p>Key projects</p>
            </div>
            <div>
              <h4 className="counter" data-target="6">0</h4>
              <p>Software handled</p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section dark">
        <div className="section-title reveal">
          <h2>Technical Skills</h2>
          <p>Software and engineering capability stack</p>
        </div>

        <div className="skills-grid">
          <div className="skill-card reveal">SOLIDWORKS</div>
          <div className="skill-card reveal">CATIA</div>
          <div className="skill-card reveal">AutoCAD</div>
          <div className="skill-card reveal">NXCAD</div>
          <div className="skill-card reveal">Fusion 360</div>
          <div className="skill-card reveal">Solid Edge</div>
          <div className="skill-card reveal">HyperWorks</div>
          <div className="skill-card reveal">Reverse Engineering</div>
          <div className="skill-card reveal">Technical Drawing</div>
          <div className="skill-card reveal">Project Management</div>
          <div className="skill-card reveal">Data Analysis</div>
          <div className="skill-card reveal">Attention to Detail</div>
        </div>

        <div className="software-bars">
          <div className="bar-item reveal">
            <span>SOLIDWORKS</span>
            <div className="bar"><div className="fill" data-width="90%"></div></div>
          </div>
          <div className="bar-item reveal">
            <span>Fusion 360</span>
            <div className="bar"><div className="fill" data-width="88%"></div></div>
          </div>
          <div className="bar-item reveal">
            <span>AutoCAD</span>
            <div className="bar"><div className="fill" data-width="85%"></div></div>
          </div>
          <div className="bar-item reveal">
            <span>CATIA</span>
            <div className="bar"><div className="fill" data-width="82%"></div></div>
          </div>
          <div className="bar-item reveal">
            <span>NXCAD</span>
            <div className="bar"><div className="fill" data-width="80%"></div></div>
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="section-title reveal">
          <h2>Featured Projects</h2>
          <p>Mechanical systems designed from concept to prototype</p>
        </div>

        <div className="project-grid">
          <div className="project-card reveal tilt-card">
            <img src={bendingImg} alt="Sheet Metal Bending Machine" />
            <div className="project-content">
              <h3>Sheet Metal Bending Machine</h3>
              <p className="project-meta">Mini Project | 10/2024 – 12/2024</p>
              <p>
                Led a group of 4 students from concept to fabrication. Created
                the complete 3D model in Fusion 360 and managed component
                design, assembly planning, and material procurement.
              </p>
              <ul>
                <li>Tool Used: Fusion 360</li>
                <li>System Type: 3-roller bending setup</li>
                <li>Output: Circular and semi-circular sheet formation</li>
              </ul>
            </div>
          </div>

          <div className="project-card reveal tilt-card">
            <img src={kharalImg} alt="Ceramic Kharal Machine" />
            <div className="project-content">
              <h3>Ceramic Kharal Machine</h3>
              <p className="project-meta">External Client Project | 02/2025</p>
              <p>
                Led a 2-member team and created the full 3D design in Fusion
                360. Designed the mechanism to convert normal powder into fine
                medicinal consistency.
              </p>
              <ul>
                <li>Tool Used: Fusion 360</li>
                <li>Client-focused design workflow</li>
                <li>Functional design with fabrication planning</li>
              </ul>
            </div>
          </div>

          <div className="project-card reveal tilt-card">
            <img src={trolleyImg} alt="360 Degree Rotating Wheel Trolley" />
            <div className="project-content">
              <h3>Trolley with 360° Rotating Wheels</h3>
              <p className="project-meta">Major Project | 08/2025 – 12/2025</p>
              <p>
                Led a group of 4 students for concept development, CAD
                modeling, and chassis fabrication. Designed the complete system
                in SOLIDWORKS for load transport on campus.
              </p>
              <ul>
                <li>Tool Used: SOLIDWORKS</li>
                <li>Focus: Mobility and structural design</li>
                <li>Output: Digital design and core chassis completed</li>
              </ul>
            </div>
          </div>

          <div className="project-card reveal tilt-card">
            <img src={droneImg} alt="Drone Mounted Smartphone Holder" />
            <div className="project-content">
              <h3>Sliding & Rotating Drone Phone Holder</h3>
              <p className="project-meta">Client Project | 22/03/2026</p>
              <p>
                Independently designed a mechanical system for a drone-mounted
                smartphone holder with adjustable sliding and rotational
                functionality, optimized for lightweight 3D printing.
              </p>
              <ul>
                <li>Complete CAD design from scratch</li>
                <li>PLA-oriented lightweight structure</li>
                <li>Prepared for client patent filing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="internships" className="section dark">
        <div className="section-title reveal">
          <h2>Internships & Industrial Exposure</h2>
          <p>Hands-on learning in CNC, automation, and product design</p>
        </div>

        <div className="timeline">
          <div className="timeline-item reveal">
            <h3>GTTC – CNC Programming & CNC Operation</h3>
            <span>09/2022 – 10/2022 | Bengaluru</span>
            <p>Internship focused on CNC programming, machine operation, and job setting fundamentals.</p>
          </div>

          <div className="timeline-item reveal">
            <h3>GTTC – Automation & PLC Programming</h3>
            <span>11/2022 – 12/2022 | Bengaluru</span>
            <p>Internship based on automation technology and PLC programming fundamentals.</p>
          </div>

          <div className="timeline-item reveal">
            <h3>Gravity India Technologies Pvt Ltd</h3>
            <span>03/2023 – 06/2023 | Graduation Intern</span>
            <p>Completed 640 hours of internship with practical exposure to automation-based systems.</p>
          </div>

          <div className="timeline-item reveal">
            <h3>Spherenex Innovation Labs – Design Engineer Intern</h3>
            <span>30/01/2026 – Present</span>
            <p>Designing and developing mechanical components and assemblies from concept to prototype and finished product.</p>
          </div>
        </div>
      </section>

      <section id="gallery" className="section">
        <div className="section-title reveal">
          <h2>Engineering Gallery</h2>
          <p>Projects, prototypes, CAD renders, and work visuals</p>
        </div>

        <div className="gallery-grid">
          <img className="reveal" src={proImg} alt="Projects" />
          <img className="reveal" src={earImg} alt="Projects" />
          <img className="reveal" src={watchImg} alt="Bending Machine" />
          <img className="reveal" src={kharalImg} alt="Kharal Machine" />
          <img className="reveal" src={bImg} alt="Drone Holder" />
          <img className="reveal" src={aImg} alt="Hero" />
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="section-title reveal">
          <h2>Contact</h2>
          <p>Open to design, CAD, and product development opportunities</p>
        </div>

        <div className="contact-grid">
          <div className="contact-card reveal">
            <h3>Email</h3>
            <p>
              <a href="mailto:nareshkumarbabu.me2026@gmail.com">
                nareshkumarbabu.me2026@gmail.com
              </a>
            </p>
          </div>
          <div className="contact-card reveal">
            <h3>Phone</h3>
            <p>
              <a href="tel:+919741866184">9741866184</a>
            </p>
          </div>
          <div className="contact-card reveal">
            <h3>Location</h3>
            <p>Bengaluru</p>
          </div>
          <div className="contact-card reveal">
            <h3>LinkedIn</h3>
            <p>
              <a
                href="https://linkedin.com/in/naresh-kumar-babu-mech-beng"
                target="_blank"
                rel="noreferrer"
              >
                View Profile
              </a>
            </p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Naresh Kumar Babu | Mechanical Engineer Portfolio</p>
      </footer>
    </>
  );
}

export default App;


