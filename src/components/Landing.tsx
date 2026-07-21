import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { profile } from "../data/profile";

const Landing = ({ children }: PropsWithChildren) => {
  const { landingRotation } = profile;
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              {profile.firstName}
              <br />
              <span>{profile.lastName}</span>
            </h1>
            <p className="landing-tagline">{profile.headline}</p>
            <div className="landing-stats">
              {profile.proofPoints.map((point) => (
                <div className="landing-stat" key={point.id}>
                  <span className="landing-stat-value">{point.value}</span>
                  <span className="landing-stat-label">{point.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="landing-info">
            <h3>{profile.title}</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">{landingRotation.line1.primary}</div>
              <div className="landing-h2-2">
                {landingRotation.line1.secondary}
              </div>
            </h2>
            <h2>
              <div className="landing-h2-info">
                {landingRotation.line2.primary}
              </div>
              <div className="landing-h2-info-1">
                {landingRotation.line2.secondary}
              </div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
