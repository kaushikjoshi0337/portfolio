import { FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaReact, FaNodeJs } from "react-icons/fa";
import { SiJquery, SiExpress, SiMongodb, SiPostman } from "react-icons/si";

const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend",
      skills: [
        { name: "HTML", icon: <FaHtml5 color="#E44D26" /> },
        { name: "CSS", icon: <FaCss3Alt color="#1572B6" /> },
        { name: "JavaScript", icon: <FaJs color="#F7DF1E" /> },
        { name: "Bootstrap", icon: <FaBootstrap color="#7952B3" /> },
        { name: "J-Query", icon: <SiJquery color="#0769AD" /> },
        { name: "React", icon: <FaReact color="#61DAFB" /> },
      ],
    },
    {
      category: "Backend",
      skills: [
        { name: "Node.js", icon: <FaNodeJs color="#3C873A" /> },
        { name: "Express.js", icon: <SiExpress color="#000000" /> },
        { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
        { name: "REST APIs", icon: <SiPostman color="#FF6C37" /> },
      ],
    },
  ];

  return (
    <div className="section">
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">Skills</h2>
          <p className="section-subtitle">Technologies and tools I work with</p>
        </div>

        <div className="skills-content" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
          {skillCategories.map((category, catIndex) => (
            <div key={catIndex} className="skill-category">
              <h3 className="category-title" style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "1rem" }}>
                {category.category}
              </h3>
              <div className="skills-list" style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="skill-item"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "0.75rem 1.25rem",
                      borderRadius: "1rem",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                      border: "1px solid #a66f6f",
                      minWidth: "150px",
                      transition: "all 0.3s ease",
                      backgroundColor: "#fff",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.05)";
                      e.currentTarget.style.boxShadow = "0 0 20px rgba(100,150,255,0.5)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.1)";
                    }}
                  >
                    <span style={{ fontSize: "1.75rem" }}>{skill.icon}</span>
                    <span
                      style={{
                        fontWeight: "600",
                        fontSize: "1rem",
                        background: "linear-gradient(90deg, #ff6ec4, #7873f5, #00f0ff)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        transition: "background-position 0.5s",
                        backgroundSize: "200% 200%",
                      }}
                    >
                      {skill.name}
                    </span>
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
