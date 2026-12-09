import "./Projects.css";
import { Link } from "react-router-dom";

export default function Projects() {
  const projects = [
    {
      name: "Memorialis: Note Taking Website",
      description: "For USERDES. An application that lets users take notes."
    },
    {
      name: "Jdgr-Blog Website",
      description: "For WEBPROG. A blog detailing my interests and hobbies."
    },
    {
      name: "The Long Road: A Text-Based Choose-Your-Own-Adventure Game",
      description: "For INPROLA. An interactive text-based game that features an interactive story with multiple endings and an inventory system."
    },
    {
      name: "ForHire: A Job Application for ",
      description: "For DASTRUC."
    },
    {
        name: "Christmas Parol",
        description: "For COMPORG. A simple Christmas parol using an Arduino Uno, a breadboard, and LEDS."
    }
  ];

  return (
    <div className="projects-page">

      <div className="navbar">
        <img src="/deregene.png" alt="proj-pic1" className="nav-image1"/>

        <Link to="/">Home</Link>
        <Link to="/projects">Gallery</Link>

        <img src="/khuu.png" alt="proj-pic2" className="nav-image2"/>
      </div>

      <h1 className="projects-title">Projects</h1>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h2>{project.name}</h2>
            <p>{project.description}</p>
          </div>
        ))}
      </div>

    </div>
  );
}