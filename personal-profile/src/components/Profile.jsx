import "./Profile.css";
import { Link } from "react-router-dom";

export default function Profile() {
  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* Banner */}
        <div className="banner">
          <img src="https://media1.tenor.com/m/VAUucyt8qMQAAAAC/jaadugar-jaadugar-sitara.gif" alt="banner" className="banner-image"/>
        </div>

        {/* Avatar */}
        <div className="avatar-container">
          <img src="/khulan.jpg" alt="pfp" className="avatar"/>
        </div>

    <div className="profile-info">
      <h1 className="profile-name">"This time, let <i>us</i> become the witches."</h1>
      <p className="profile-bio">It has been so frustrating merely sitting by and being protected until now, unable to do anything on account of my sex.
        But now, please forge me into the arrow that will defend everyone. Please watch over me as this daughter of the Merged—the most skilled of archers—brings down the wolf.</p>
    </div>

      <div className="button-grid">
        <Link to="/projects" className="project-box">Projects</Link>
        
        <Link to="/projects" className="project-box">Gallery</Link>

        <Link to="/projects" className="project-box">Contact Info</Link>
      </div>
</div>

      </div>
  );
}