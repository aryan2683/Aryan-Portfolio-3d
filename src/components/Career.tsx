import "./styles/Career.css";
import { achievements } from "../data/achievements";
import { education, experience } from "../data/experience";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {experience.map((job) => (
            <div key={job.id}>
              <div className="career-info-box">
                <div className="career-info-in">
                  <div className="career-role">
                    <h4>{job.role}</h4>
                    <h5>
                      {job.company} · {job.location}
                    </h5>
                  </div>
                  <h3>{job.period}</h3>
                </div>
                <p>{job.summary}</p>
              </div>
              {job.stages.map((stage) => (
                <div className="career-info-box career-stage" key={stage.id}>
                  <div className="career-info-in">
                    <div className="career-role">
                      <h6 className="career-stage-label">{stage.label}</h6>
                      <h4>{stage.title}</h4>
                      <h5>{stage.context}</h5>
                    </div>
                    <h3>{stage.period}</h3>
                  </div>
                  <p>{stage.description}</p>
                </div>
              ))}
            </div>
          ))}
          {achievements.map((achievement) => (
            <div className="career-info-box" key={achievement.id}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{achievement.title}</h4>
                  <h5>Recognition · {achievement.issuer}</h5>
                </div>
                <h3>{achievement.date}</h3>
              </div>
              <p>{achievement.description}</p>
            </div>
          ))}
          {education.map((item) => (
            <div className="career-info-box" key={item.id}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{item.degree}</h4>
                  <h5>{item.institution}</h5>
                </div>
                <h3>{item.period}</h3>
              </div>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
