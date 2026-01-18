import { FiDownload, FiFileText } from "react-icons/fi";
import SectionWrapper from "./SectionWrapper";

const Resume = () => {
  return (
    <SectionWrapper
      id="resume"
      title="Resume"
      subtitle="Quick overview of my experience and a downloadable CV."
    >
      <div className="card">
        <p style={{ fontSize: "0.9rem", color: "#e5e7eb" }}>
          Highlight your experience level, roles, and key achievements here.
          Keep it short and point people to download the full resume.
        </p>
        <div className="resume-actions">
          <a
            href="/your-resume.pdf"
            download
            className="btn-primary"
            style={{ textDecoration: "none" }}
          >
            <FiDownload size={16} />
            <span>Download Resume</span>
          </a>
          <button
            className="btn-outline"
            onClick={() => window.open("/your-resume.pdf", "_blank")}
          >
            <FiFileText size={16} />
            <span>View Online</span>
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Resume;



