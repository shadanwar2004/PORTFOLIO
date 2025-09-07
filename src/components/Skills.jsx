import categories from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">
        Technical <span className="highlight">Skills</span>
      </h2>
      <div className="skills-grid">
        {categories.map((category, idx) => (
          <div key={idx} className="skill-card">
            <h3 className="skill-category">{category.name}</h3>
            <div className="skills-list">
              {category.skills.map((skill, i) => (
                <div key={i} className="skill">
                  <img
                    src={skill.image}
                    alt={skill.name}
                    className="skill-icon"
                  />
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="hero-subtitle">...and still learning new technologies</p>
    </section>
  );
}
