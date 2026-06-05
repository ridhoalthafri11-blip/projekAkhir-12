import "../styles/projects.css";

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <div className="project-card-image">
        <img src={project.image} alt={project.title} />
      </div>
      <div className="project-card-body">
        <span className="project-category">{project.category}</span>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        {project.tech.length > 0 && (
          <div className="project-tech">
            {project.tech.map((tech, index) => (
              <span key={index} className="tech-tag">{tech}</span>
            ))}
          </div>
        )}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-btn"
        >
          {project.buttonText}
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
