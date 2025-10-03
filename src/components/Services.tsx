import { Code, Database, Smartphone, Cloud, Palette, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Code size={40} />,
      title: 'Frontend Development',
      description: 'Building responsive and interactive user interfaces using React, Javascript, and modern CSS frameworks.',
    },
    {
      icon: <Database size={40} />,
      title: 'Backend Development',
      description: 'Creating robust server-side applications with Node.js, Express, and database management.',
    },
    {
      icon: <Smartphone size={40} />,
      title: 'Responsive Design',
      description: 'Ensuring seamless experiences across all devices with mobile-first design principles.',
    },
    // {
    //   icon: <Cloud size={40} />,
    //   title: 'Cloud Solutions',
    //   description: 'Deploying and managing applications on cloud platforms like AWS, Azure, and Vercel.',
    // },
    // {
    //   icon: <Palette size={40} />,
    //   title: 'UI/UX Design',
    //   description: 'Creating intuitive and visually appealing interfaces that enhance user experience.',
    // },
    // {
    //   icon: <Zap size={40} />,
    //   title: 'Performance Optimization',
    //   description: 'Optimizing applications for speed, efficiency, and excellent user experience.',
    // },
  ];

  return (
    <div className="section">
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">Services</h2>
          <p className="section-subtitle">What I offer to help your business grow</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
