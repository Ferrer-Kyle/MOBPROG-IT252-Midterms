
import "./Profile.css";
import { Link } from "react-router-dom";

export default function Profile() {
  return (
    <div className="profile-page">
      <div className="profile-container">

        <div className="banner">
          <img src="https://media1.tenor.com/m/VAUucyt8qMQAAAAC/jaadugar-jaadugar-sitara.gif" alt="banner" className="banner-image"/>
        </div>

        <div className="avatar-container">
          <img src="/khulan.png" alt="pfp" className="avatar" />
        </div>

        {/* Profile Information */}
        <div className="profile-info">
          <h1 className="profile-name">
            "This time, let <i>us</i> become the witches."
          </h1>

          <p className="profile-bio">
            It has been so frustrating merely sitting by and being protected
            until now, unable to do anything on account of my sex.
            But now, please forge me into the arrow that will defend everyone.
            Please watch over me as this daughter of the Merged—the most
            skilled of archers—brings down the wolf.
          </p>
        </div>

        {/* Navigation Buttons */}
        <div className="button-grid">
          <Link to="/Projects" className="project-box">Projects</Link>
          <Link to="/Gallery" className="project-box">Gallery</Link>
          <Link to="/Feedback" className="project-box">Feedback</Link>
        </div>

        {/* Tumblr-style About Me Post */}
        <div className="about-post">

          <div className="post-header">
            <img src="/khulan.png" alt="profile" className="post-avatar" />

            <div className="post-user">
              <h3>About Me</h3>
              <span>@yourusername · Personal Post</span>
            </div>
          </div>

          <div className="post-content">
            <h2>♡ A little about myself</h2>

            <p>
              Hello! Welcome to my little corner of the internet.
              This is where I share a little bit about myself,
              my interests, and the things I enjoy.
            </p>

            <h2>♡ Interests & Hobbies</h2>

            <ul>
              <li>Watching anime and reading manga</li>
              <li>Exploring different stories and fictional worlds</li>
              <li>Listening to music</li>
              <li>Creating and designing things</li>
            </ul>

            <h2>♡ Currently Into</h2>

            <p>
              Currently spending my time exploring my interests,
              working on projects, and enjoying the little things
              that make life interesting.
            </p>

            <h2>♡ Fun Fact</h2>

            <p>
              I love characters, stories, and fictional worlds
              that leave a lasting impression on me.
            </p>
          </div>

          <div className="post-footer">
            <span>♡ personal blog</span>
            <span>✧ thanks for visiting!</span>
          </div>

        </div>

      </div>
    </div>
  );
}
