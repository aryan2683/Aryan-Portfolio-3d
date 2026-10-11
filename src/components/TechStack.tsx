import { CSSProperties, useEffect, useRef, useState } from "react";
import { IconType } from "react-icons";
import {
  SiAppstore,
  SiGit,
  SiHuggingface,
  SiOptuna,
  SiPython,
  SiPytorch,
  SiScikitlearn,
  SiSwift,
  SiTensorflow,
} from "react-icons/si";
import "./styles/TechStack.css";
import { mlStack, productStack, Tech } from "../data/techStack";

const icons: Record<string, IconType> = {
  python: SiPython,
  pytorch: SiPytorch,
  huggingface: SiHuggingface,
  tensorflow: SiTensorflow,
  sklearn: SiScikitlearn,
  optuna: SiOptuna,
  swift: SiSwift,
  appstore: SiAppstore,
  git: SiGit,
};

const allTech = [...mlStack, ...productStack];

const TechStack = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHeld, setIsHeld] = useState(false);
  const [active, setActive] = useState(0);

  // Orbits only spin while the section is on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(sectionRef.current!);
    return () => observer.disconnect();
  }, []);

  // Spotlight tours the stack on its own until someone picks a planet.
  useEffect(() => {
    if (!isVisible || isHeld) return;
    const timer = setInterval(
      () => setActive((index) => (index + 1) % allTech.length),
      1800
    );
    return () => clearInterval(timer);
  }, [isVisible, isHeld]);

  const renderRing = (stack: Tech[], offset: number, className: string) => (
    <div className={`orbit-ring ${className}`}>
      {stack.map((tech, index) => {
        const Icon = tech.icon ? icons[tech.icon] : null;
        const globalIndex = offset + index;
        return (
          <div
            className="orbit-slot"
            key={tech.name}
            style={
              { "--angle": `${(360 / stack.length) * index}deg` } as CSSProperties
            }
          >
            <button
              className={`orbit-planet ${
                globalIndex === active ? "orbit-planet-active" : ""
              }`}
              style={{ "--brand": tech.color } as CSSProperties}
              onMouseEnter={() => {
                setIsHeld(true);
                setActive(globalIndex);
              }}
              onMouseLeave={() => setIsHeld(false)}
              onFocus={() => setActive(globalIndex)}
              onClick={() => setActive(globalIndex)}
              aria-label={`${tech.name} — ${tech.group}`}
              data-cursor="disable"
            >
              {Icon ? <Icon /> : <span>{tech.mark}</span>}
            </button>
          </div>
        );
      })}
    </div>
  );

  const current = allTech[active];

  return (
    <div
      className={`techstack ${isVisible ? "techstack-in" : ""} ${
        isHeld ? "techstack-held" : ""
      }`}
      ref={sectionRef}
    >
      <h2>
        My <span>Techstack</span>
      </h2>
      <div className="orbit">
        {renderRing(productStack, mlStack.length, "orbit-ring-outer")}
        {renderRing(mlStack, 0, "orbit-ring-inner")}
        <div
          className="orbit-core"
          style={{ "--brand": current.color } as CSSProperties}
          aria-live="polite"
        >
          <div className="orbit-core-name" key={current.name}>
            {current.name}
          </div>
          <div className="orbit-core-group">{current.group}</div>
        </div>
      </div>
    </div>
  );
};

export default TechStack;
