import SectionWrapper from "./SectionWrapper";

const About = () => {
  return (
    <SectionWrapper
      id="about"
      title="About Me"
      subtitle="A quick introduction about who you are and what you do."
    >
      <div className="card">
        <p style={{ fontSize: "0.95rem", lineHeight: 1.6 }}>
          I&apos;m a frontend developer based in Your City, focused on building
          clean and animated interfaces with React. Replace this paragraph
          with your own story, background, and goals.
        </p>
        <div className="tag-row">
          <span className="tag">2+ years experience</span>
          <span className="tag">Freelance friendly</span>
          <span className="tag">Remote / On‑site</span>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
