import "./styles/Skills.css";
import { skillGroups } from "../data/skills";

const Skills = () => {
  return (
    <div className="skills-section" id="skills">
      <div className="skills-container section-container">
        <h2>
          My <span>Skills</span>
        </h2>
        <div className="skills-groups">
          {skillGroups.map((group) => (
            <div className="skills-group" key={group.id}>
              <h3>{group.title}</h3>
              <div className="skills-tags">
                {group.skills.map((skill) => (
                  <div className="skills-tag" key={skill}>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
