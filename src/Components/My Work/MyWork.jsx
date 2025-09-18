// 

import React from "react";
import "./MyWork.css";

const MyWork = () => {
  const projects = [
    {
      id: 1,
      title: "Portfolio Website",
      img: "/hello.png",
      desc: "A sleek personal portfolio showcasing my skills, projects, and resume.",
      tags: ["React", "CSS", "Responsive"],
    },
    {
      id: 2,
      title: "E-Commerce Store",
      img: "/image.png",
      desc: "An online shop with cart, checkout, and product filters.",
      tags: ["React", "Node.js", "Stripe"],
    },
    {
      id: 3,
      title: "Blog Platform",
      img: "/hiiii.png",
      desc: "A CMS-style blog system with Markdown support.",
      tags: ["Next.js", "MongoDB", "Tailwind"],
    },
    {
      id: 4,
      title: "Dashboard UI",
      img: "/hello.png",
      desc: "Analytics dashboard with charts, dark mode, and role-based login.",
      tags: ["React", "Recharts", "Firebase"],
    },
    {
      id: 5,
      title: "Chat Application",
      img: "/image.png",
      desc: "Real-time chat with authentication and media sharing.",
      tags: ["React", "Socket.io", "Firebase"],
    },
    {
      id: 6,
      title: "Fitness Tracker",
      img: "/hiiii.png",
      desc: "Track workouts, calories, and goals with a clean UI.",
      tags: ["React Native", "Express", "MongoDB"],
    },
  ];

  return (
    <section className="mywork">
      {/* Title */}
      <div className="mywork-title">
        <h1>My Latest Work</h1>
        <p>
          A collection of projects that highlight my design and development journey.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="mywork-container">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <img src={project.img} alt={project.title} />
            <div className="overlay">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="tags">
                {project.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>
              <button className="view-btn">View Project</button>
            </div>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="mywork-button">
        <button>Show More</button>
      </div>
    </section>
  );
};

export default MyWork;
