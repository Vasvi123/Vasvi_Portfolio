const ProjectCard = ({ title, description, link, tags }) => {
  return (
    <div className="project-card">
      {/* LEFT COLUMN EMPTY or REMOVE IMAGE COMPLETELY */}
      <div></div>

      {/* RIGHT COLUMN */}
      <div>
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
    </div>
  );
};

export default ProjectCard;
