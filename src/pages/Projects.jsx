import { useState } from "react";
import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import "../styles/projects.css";

const Projects = () => {
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(projects.map((p) => p.category))];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div className="projects-page">
      <section className="projects-section">
        <div className="container">
          <h1 className="section-title">My Projects</h1>
          <p className="section-subtitle">
            Berikut adalah proyek-proyek yang telah saya kerjakan
          </p>

          <div className="filter-buttons">
            {categories.map((cat, index) => (
              <button
                key={index}
                className={`filter-btn ${filter === cat ? "active" : ""}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
