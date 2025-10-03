import { User, Briefcase, Award, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="section">
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Get to know me better</p>
        </div>

        <div className="about-content">
          <div className="about-text fade-in">
            <p className="about-description">
              I'm a passionate Full Stack Developer with expertise in building modern,
              scalable web applications. With a strong foundation in both frontend and
              backend technologies, I bring ideas to life through clean, efficient code.
            </p>
            <p className="about-description">
              My journey in web development started with a curiosity for creating
              interactive experiences. Today, I specialize in React, Node.js, and
              cloud technologies, constantly learning and adapting to new technologies.
            </p>
          </div>

          <div className="about-cards">
            <div className="about-card fade-in">
              <div className="about-card-icon">
                <User size={32} />
              </div>
              <h3>Problem Solver</h3>
              <p>I love tackling complex challenges and finding elegant solutions</p>
            </div>

            <div className="about-card fade-in">
              <div className="about-card-icon">
                <Briefcase size={32} />
              </div>
              <h3>Professional</h3>
              <p>Dedicated to delivering high-quality work and meeting deadlines</p>
            </div>

            <div className="about-card fade-in">
              <div className="about-card-icon">
                <Award size={32} />
              </div>
              <h3>Experienced</h3>
              <p>Years of experience in full stack development and architecture</p>
            </div>

            <div className="about-card fade-in">
              <div className="about-card-icon">
                <Heart size={32} />
              </div>
              <h3>Passionate</h3>
              <p>Genuinely excited about technology and continuous learning</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
