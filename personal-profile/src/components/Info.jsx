import { Link } from "react-router-dom";
import "./Info.css";

export default function Info() {
  return (
    <div className="info-page">

      <div className="navbar">
        <img src="/deregene.png" alt="" className="nav-image1"/>

        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/info">Info</Link>

        <img src="/khuu.png" alt="" className="nav-image2"/>
      </div>

      <h1 className="info-title">About Me</h1>

      <div className="tumblr-post">
        <div className="post-header">
          <h2>Kyle Ferrer</h2>
          <p>posted today ✦ personal</p>
        </div>

        <div className="post-content">
          <p>
            Hello! I'm Kyle, a student interested in web
            development, programming, art, and design.
          </p>

          <p>
            I enjoy creating websites and experimenting
            with different aesthetics inspired by Tumblr,
            blogs, and personal portfolio sites.
          </p>

          <p>
            Some technologies I use include React,
            JavaScript, HTML, CSS, and Git.
          </p>

          <p>
            Outside of coding, I enjoy drawing, character
            design, and building creative projects.
          </p>
        </div>

        <div className="post-tags">
          #aboutme #react #portfolio #art #programming
        </div>
      </div>

    </div>
  );
}