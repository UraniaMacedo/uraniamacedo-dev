import "./App.css";

const contacts = {
  email: "macedourania@gmail.com",
  whatsapp: "https://wa.me/351912098317",
  github: "https://github.com/UraniaMacedo",
  linkedin: "https://www.linkedin.com/in/urania-pinho-3b7b143b1",
};

const projects = [
  {
    title: "SnapShrink - Video & Image",
    description:
      "Mobile app published on Google Play for reducing image and video file sizes, making it easier to share files on WhatsApp, Instagram and other digital platforms.",
    descriptionPt:
      "Aplicativo mobile publicado na Google Play para reduzir imagens e vídeos, facilitando o envio de arquivos no WhatsApp, Instagram e outros canais digitais.",
    tech: ["Mobile App", "Image Tools", "Video Tools", "Google Play"],
    github: "#",
    live: "https://play.google.com/store/apps/details?id=com.macedourania.snapshrink",
    type: "Mobile App",
    liveLabel: "Google Play",
    image: "/snapshrink-preview.jpg",
  },
  {
    title: "PDF Agora",
    description:
      "A web app for handling PDF files directly in the browser, focused on online tools, usability, SEO and monetization.",
    descriptionPt:
      "App web para manipulação de arquivos PDF diretamente no navegador, com foco em ferramentas online, usabilidade, SEO e monetização.",
    tech: ["React", "Vite", "JavaScript", "PDF Tools", "Vercel"],
    github: "https://github.com/UraniaMacedo/pdf-online-completo",
    live: "https://www.pdfagora.com.br",
    type: "Web App",
    liveLabel: "Live Website",
    image: "/pdfagora-preview.jpg",
  },
  {
    title: "Clinic Management System - BGMax",
    description:
      "A full-stack clinic management system built with Python and Django, including patient registration, service scheduling and administrative workflows.",
    descriptionPt:
      "Sistema full-stack para gestão de clínica de estética, com cadastro de pacientes, agendamento de serviços e rotinas administrativas.",
    tech: ["Python", "Django", "SQLite", "HTML", "CSS"],
    github: "https://github.com/UraniaMacedo/sistema-clinica-bgmax",
    live: "#",
    type: "Full Stack",
    liveLabel: "Live Demo",
    image: "/clinica-bgmax-preview.jpg",
  },
  {
    title: "Digital Products & SaaS Interfaces",
    description:
      "Web projects focused on landing pages, dashboards, smart links, monetization, automation and product-oriented user experience.",
    descriptionPt:
      "Projetos web focados em landing pages, dashboards, links inteligentes, monetização, automações e experiência de usuário orientada a produto.",
    tech: ["React", "JavaScript", "UI/UX", "Supabase"],
    github: "https://github.com/UraniaMacedo",
    live: "#",
    type: "Product Design",
    liveLabel: "Live Demo",
  },
];

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Vite",
  "Git",
  "GitHub",
  "Vercel",
  "Supabase",
  "Python",
  "Django",
  "SQLite",
  "Responsive Design",
  "SEO Basics",
  "Mobile Apps",
  "Web Apps",
  "Product Thinking",
];

const journey = [
  {
    year: "Now",
    title: "Frontend & Web/Mobile App Developer",
    text: "Building real web and mobile applications, publishing digital products online and improving skills in React, JavaScript, TypeScript, Next.js and Supabase.",
    textPt:
      "Criando aplicações web e mobile reais, publicando produtos digitais online e evoluindo em React, JavaScript, TypeScript, Next.js e Supabase.",
  },
  {
    year: "Projects",
    title: "Hands-on Product Development",
    text: "Created practical applications, web tools and business-focused digital products with attention to usability, deployment and real-world value.",
    textPt:
      "Desenvolvimento de aplicações práticas, ferramentas web e produtos digitais com foco em usabilidade, publicação e valor real para o usuário.",
  },
  {
    year: "Goal",
    title: "Remote International Opportunities",
    text: "Focused on growing as a developer and working on remote projects with modern web technologies.",
    textPt:
      "Foco em crescer como desenvolvedora e atuar em projetos remotos usando tecnologias modernas para web e mobile.",
  },
];

function App() {
  return (
    <main className="page">
      <header className="header">
        <a href="#" className="logo">
          Urania<span>Macedo</span>
        </a>

        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <div className="heroContent">
          <p className="eyebrow">
            Frontend Developer • Web Apps • Mobile Apps
          </p>

          <h1>
            Building digital products with purpose, usability and business
            value.
          </h1>

          <p className="heroText">
            I am Urania Macedo, a Frontend & Web/Mobile App Developer based in
            Lisbon, Portugal. I create real web applications, mobile apps and
            digital tools using React, JavaScript, Vite, Supabase and modern
            deployment platforms.
          </p>

          <p className="heroText ptText">
            Sou desenvolvedora Frontend e Web/Mobile em Lisboa, Portugal, com
            experiência prática criando aplicações web, apps mobile e produtos
            digitais publicados.
          </p>

          <div className="heroActions">
            <a href="#projects" className="btn primary">
              View Projects
            </a>

            <a href={`mailto:${contacts.email}`} className="btn secondary">
              Send Email
            </a>

            <a
              href={contacts.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn secondary"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="heroCard">
          <img
            src="/urania-profile.jpg"
            alt="Urania Macedo em Lisboa, Portugal"
            className="profilePhoto"
          />

          <div className="status">
            <span></span>
            Available for remote projects
          </div>

          <h2>Urania Macedo</h2>

          <p>
            Frontend & Web/Mobile App Developer based in Lisbon, Portugal.
            Building web apps, mobile apps and digital products.
          </p>

          <div className="miniStats">
            <div>
              <strong>3+</strong>
              <span>Real projects</span>
            </div>

            <div>
              <strong>15+</strong>
              <span>Technologies</span>
            </div>

            <div>
              <strong>100%</strong>
              <span>Hands-on</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="sectionHeader">
          <p>About me</p>
          <h2>Developer with product vision and practical execution.</h2>
        </div>

        <div className="aboutGrid">
          <p>
            I am currently transitioning into the technology market with real
            hands-on experience building web applications, mobile apps and
            digital products. My work includes projects published online and an
            app available on Google Play.
          </p>

          <p className="ptText">
            Estou em transição de carreira para tecnologia, mas já atuo na
            prática criando produtos reais. Meu foco é crescer como
            desenvolvedora Frontend e Web/Mobile, com atenção à usabilidade,
            publicação, performance e valor de negócio.
          </p>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="sectionHeader">
          <p>Skills</p>
          <h2>Technologies I use and continue improving.</h2>
        </div>

        <div className="skills">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <div className="sectionHeader">
          <p>Selected work</p>
          <h2>Projects built with real-world purpose.</h2>
        </div>

        <div className="projects">
          {projects.map((project) => (
            <article className="projectCard" key={project.title}>
              {project.image && (
                <div className="projectImageWrap">
                  <img
                    src={project.image}
                    alt={`Preview do projeto ${project.title}`}
                    className="projectImage"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="projectTop">
                <span>{project.type}</span>
                <span>↗</span>
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>
              <p className="ptText">{project.descriptionPt}</p>

              <div className="techs">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="projectLinks">
                {project.github !== "#" && (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                )}

                {project.live !== "#" && (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    {project.liveLabel}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="sectionHeader">
          <p>Journey</p>
          <h2>Focused on growth, consistency and international readiness.</h2>
        </div>

        <div className="timeline">
          {journey.map((item) => (
            <div className="timelineItem" key={item.title}>
              <span>{item.year}</span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <p className="ptText">{item.textPt}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <p>Let’s build something useful.</p>

        <h2>
          Open to frontend, web apps, mobile apps and remote opportunities.
        </h2>

        <div className="contactActions">
          <a href={`mailto:${contacts.email}`} className="btn primary">
            Send Email
          </a>

          <a
            href={contacts.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            WhatsApp
          </a>

          <a
            href={contacts.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            LinkedIn
          </a>

          <a
            href={contacts.github}
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            GitHub
          </a>
        </div>
      </section>

      <footer>
        <p>
          © 2026 Urania Macedo. Built with React and Vite. Based in Lisbon,
          Portugal.
        </p>
      </footer>
    </main>
  );
}

export default App;