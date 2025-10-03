import { GraduationCap, BookOpen, Award } from 'lucide-react';

const Education = () => {
  const education = [
    {
      icon: <GraduationCap size={32} />,
      degree: 'Bachelor of Arts',
      institution: 'Maharaja Krishnakumar Bhavnagar University',
      year: '2023 - 2025',
      // description: 'Specialized in Software Engineering and Web Technologies',
    },
    {
      icon: <BookOpen size={32} />,
      degree: 'Full Stack Web Development',
      institution: 'Red & White Multimedia Education',
      year: '2024',
      // description: 'Intensive training in MERN stack and modern web development',
    },
    {
      icon: <Award size={32} />,
      degree: 'Higher Secondary Kelvani Mandal School',
      institution: '12th Completed',
      year: '2022 - Present',
      // description: 'AWS Certified, React Advanced Patterns, Node.js Expert',
    },
  ];

  return (
    <div className="section">
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">My academic journey and certifications</p>
        </div>

        <div className="education-timeline">
          {education.map((item, index) => (
            <div key={index} className="timeline-item fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="timeline-icon">{item.icon}</div>
              <div className="timeline-content">
                <div className="timeline-year">{item.year}</div>
                <h3 className="timeline-title">{item.degree}</h3>
                <h4 className="timeline-institution">{item.institution}</h4>
                {/* <p className="timeline-description">{item.description}</p> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;
