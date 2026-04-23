const ProjectCard = ({ title, description, link, tags }) => {
  return (
    <div className="project-card">
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="project-title-link"
      >
        <h3 className="project-title">
          {title}
          <span className="arrow">↗</span>
        </h3>
      </a>

      <p className="project-description">{description}</p>

      <ul className="project-tags">
        {tags.map((tag, idx) => (
          <li key={idx} className="tag">{tag}</li>
        ))}
      </ul>
    </div>
  );
};

export default ProjectCard;
