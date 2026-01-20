export default function ExperienceCard({ period, title, company, description, skills, certificateLink }) {
  return (
    <div className="exp-card">
      <div className="period">{period}</div>

      <div className="details">
        <h3 className="card-title">
          {title}
          {certificateLink && (
            <a
              href={certificateLink}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                marginLeft: "6px",
                fontSize: "1.1rem",
                color: "var(--white)",
                textDecoration: "none"
              }}
              aria-label="Certificate Link"
            >
              ↗
            </a>
          )}
          {" • "}{company}
        </h3>

        <p className="card-desc">{description}</p>

        <div className="tag-container">
          {skills.map(skill => (
            <span key={skill} className="tag">{skill}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
