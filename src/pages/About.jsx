import skills from "../data/skills";
import ProfilePhoto from "../components/ProfilePhoto";
import "../styles/about.css";

const About = () => {
  return (
    <div className="about-page">
      <section className="about-section">
        <div className="container">
          <h1 className="section-title">About Me</h1>
          <div className="about-content">
            <div className="about-profile-col">
              <ProfilePhoto size={280} />
              <div className="about-profile-info">
                <h3>Ridho Althafri</h3>
                <p>Student at SMA IT HSI</p>
                <p>Sumatera Barat, Indonesia</p>
              </div>
              <div className="about-badges">
                <span className="about-badge">💻 IT Enthusiast</span>
                <span className="about-badge">⚽ Futsal Player</span>
                <span className="about-badge">📖 Tahfidz Student</span>
                <span className="about-badge">🇬🇧 English Learner</span>
              </div>
            </div>
            <div className="about-text-col">
              <div className="about-text">
                <p>
                  Halo, saya <strong>Ridho Althafri</strong>, seorang pelajar yang memiliki minat besar dalam bidang teknologi informasi, pengembangan web, serta pembelajaran bahasa. Saya senang mempelajari hal-hal baru dan mengembangkan berbagai proyek yang dapat meningkatkan kemampuan saya di bidang IT.
                </p>
                <p>
                  Selain teknologi, saya juga aktif dalam kegiatan Tahfidz Al-Qur&apos;an serta memiliki ketertarikan dalam Bahasa Arab dan Bahasa Inggris. Saya percaya bahwa disiplin, konsistensi, dan semangat belajar merupakan kunci utama dalam mencapai tujuan.
                </p>
                <p>
                  Saya juga menyukai olahraga, khususnya futsal dan sepak bola, yang membantu saya melatih kerja sama tim, kepemimpinan, dan sportivitas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="interests-section">
        <div className="container">
          <h2 className="section-title">Interests</h2>
          <div className="interests-grid">
            <span className="interest-tag">Information Technology</span>
            <span className="interest-tag">Web Development</span>
            <span className="interest-tag">ReactJS Development</span>
            <span className="interest-tag">UI/UX Design</span>
            <span className="interest-tag">Arabic Language</span>
            <span className="interest-tag">English Language</span>
            <span className="interest-tag">Tahfidz Al-Qur&apos;an</span>
            <span className="interest-tag">Educational Technology</span>
          </div>
        </div>
      </section>

      <section className="hobbies-section">
        <div className="container">
          <h2 className="section-title">Hobbies</h2>
          <div className="hobbies-grid">
            <div className="hobby-card">Playing Futsal</div>
            <div className="hobby-card">Playing Football</div>
            <div className="hobby-card">Learning New Technologies</div>
            <div className="hobby-card">Reading &amp; Self Development</div>
          </div>
        </div>
      </section>

      <section className="education-section">
        <div className="container">
          <h2 className="section-title">Education</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-year">2024 - Present</span>
                <h3>SMA IT HSI</h3>
                <div className="timeline-details">
                  <p>Focus Areas:</p>
                  <ul>
                    <li>Software Engineering</li>
                    <li>Web Development</li>
                    <li>Arabic Language</li>
                    <li>Tahfidz Al-Qur&apos;an</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section">
        <div className="container">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3 className="skill-category-title">Frontend Development</h3>
              <div className="skill-cards">
                {skills.frontend.map((skill, index) => (
                  <div key={index} className="skill-card">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <h3 className="skill-category-title">Tools</h3>
              <div className="skill-cards">
                {skills.tools.map((skill, index) => (
                  <div key={index} className="skill-card">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <h3 className="skill-category-title">Languages</h3>
              <div className="skill-cards">
                {skills.languages.map((skill, index) => (
                  <div key={index} className="skill-card">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <h3 className="skill-category-title">Soft Skills</h3>
              <div className="skill-cards">
                {skills.softSkills.map((skill, index) => (
                  <div key={index} className="skill-card">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
