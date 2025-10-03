import { Code, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  // Random image URL (Unsplash example)
  const randomImage = "https://www.rlogical.com/wp-content/uploads/2024/05/mern-stack-development.webp";

    return (
    <div className="home-section">
      <div className="container">
        <div className="home-content">
          <div className="home-text fade-in">
            <span className="greeting">Hello, I'm</span>
            <h1 className="name">Kaushik Joshi</h1>
            <h2 className="title">Full Stack Developer</h2>
            <p className="description">
              Passionate about creating beautiful, functional web applications
              that make a difference. Specialized in React, Node.js, and modern
              web technologies.
            </p>
            <div className="home-buttons">
              <Link to="https://github.com/kaushikjoshi0337" className="btn btn-primary">
                <Sparkles size={20} />
                Get In Touch
              </Link>
              <Link to="/about" className="btn btn-secondary">
                <Code size={20} />
                View My Work
              </Link>
            </div>
          </div>

          {/* Right Side Image Section */}
          <div className="home-image fade-in-right">
            <div className="image-wrapper">
              <div className="image-placeholder">
                <img
                  src={randomImage}   // Random image from Unsplash
                  alt="Kaushik Joshi"
                  className="placeholder-icon"
                />
              </div>

              <div className="floating-card card-1">
                <Code size={24} />
                <span>Javascript</span>
              </div>
              <div className="floating-card card-2">
                <Code size={24} />
                <span>React</span>
              </div>
              <div className="floating-card card-3">
                <Code size={24} />
                <span>Node.js</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
