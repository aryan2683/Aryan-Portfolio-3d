import { CSSProperties, useEffect, useRef } from "react";
import "./styles/About.css";
import { profile } from "../data/profile";

// Illustrative prompt for the redaction animation — every value is made up.
const redactionLines: { text: string; value: string; tag: string }[] = [
  { text: "Summarise the claim for ", value: "Jane Doe", tag: "PII" },
  { text: "DOB ", value: "04/12/1988", tag: "PHI" },
  { text: "Card ", value: "4111 1111 1111 1111", tag: "PCI" },
  { text: "Key ", value: "sk-test-51Hx…9f2a", tag: "SECRET" },
];

// "~200K" → prefix "~", number 200, suffix "K" so the number can count up.
const splitStat = (value: string) => {
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  return match
    ? { prefix: match[1], target: Number(match[2]), suffix: match[3] }
    : { prefix: value, target: null, suffix: "" };
};

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Animations only run while the section is on screen.
  useEffect(() => {
    const section = sectionRef.current!;
    const observer = new IntersectionObserver(
      ([entry]) => section.classList.toggle("about-in", entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-section" id="about" ref={sectionRef}>
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">{profile.about}</p>

        <div className="about-demo" aria-hidden="true">
          <div className="about-demo-bar">
            <span className="about-demo-dots"></span>
            <span className="about-demo-title">prompt → redaction</span>
            <span className="about-demo-status">
              <span className="about-demo-scanning">scanning…</span>
              <span className="about-demo-done">
                {redactionLines.length} entities redacted
              </span>
            </span>
          </div>
          <div className="about-demo-body">
            <div className="about-demo-scan"></div>
            {redactionLines.map((line, index) => (
              <div className="about-demo-line" key={line.tag}>
                {line.text}
                <span
                  className="about-redact"
                  style={{ animationDelay: `${index * 0.5}s` }}
                >
                  <span className="about-redact-raw">{line.value}</span>
                  <span className="about-redact-tag">{line.tag}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="about-demo-note">Illustrative — sample data</div>
        </div>

        <div className="about-stats">
          {profile.proofPoints.map((point) => {
            const { prefix, target, suffix } = splitStat(point.value);
            return (
              <div
                className="about-stat"
                key={point.id}
                aria-label={`${point.value} ${point.label}`}
              >
                <div className="about-stat-value" aria-hidden="true">
                  {prefix}
                  {target !== null && (
                    <span
                      className="about-stat-num"
                      style={{ "--target": target } as CSSProperties}
                    ></span>
                  )}
                  {suffix}
                </div>
                <div className="about-stat-label" aria-hidden="true">
                  {point.label}
                </div>
              </div>
            );
          })}
        </div>

        <div className="about-also">
          {profile.aboutAlso.map((item) => (
            <span className="about-chip" key={item}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
