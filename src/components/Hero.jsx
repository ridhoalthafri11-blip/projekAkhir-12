import { Link } from "react-router-dom";
import ProfilePhoto from "./ProfilePhoto";
import "../styles/home.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-left">
          <h1 className="hero-greeting">Hi, I&apos;m</h1>
          <h1 className="hero-name">Ridho Althafri 👋</h1>
          <p className="hero-status">Student • IT Enthusiast • Futsal Player • Lifelong Learner</p>
          <p className="hero-tagline">
            Passionate student with a strong interest in technology, web development, language learning, and self-development. I enjoy building digital projects, learning new skills, and challenging myself to grow every day.
          </p>
          <p className="hero-quote">
            &ldquo;Keep Learning, Keep Growing, and Never Stop Improving.&rdquo;
          </p>
          <div className="hero-actions">
            <Link to="/project" className="btn btn-primary">
              View Projects
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Contact Me
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">8+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">4+</span>
              <span className="stat-label">Frontend Tech</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">3</span>
              <span className="stat-label">Languages</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">2+</span>
              <span className="stat-label">Years Learning</span>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-image-bg-decor">
            <div className="blur-circle blur-circle-1"></div>
            <div className="blur-circle blur-circle-2"></div>
          </div>
          <ProfilePhoto size={350} animate />
        </div>
      </div>
    </section>
  );
};

export default Hero;
