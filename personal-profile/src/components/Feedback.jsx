import "./Feedback.css";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Feedback() {
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !feedback.trim()) {
      return;
    }

    setSent(true);
    setName("");
    setFeedback("");

    setTimeout(() => {
      setSent(false);
    }, 3000);
  };

  return (
    <div className="feedback-page">

      <div className="navbar">
        <img src="/deregene.png" className="nav-image1"/>

        <Link to="/">Home</Link>
        <Link to="/Projects">Projects</Link>
        <Link to="/Gallery">Gallery</Link>

        <img src="/khuu.png" className="nav-image2"/>
      </div>

      <h1 className="feedback-title">Feedback</h1>

      <p className="feedback-subtitle">The authority of the Khan cannot be undermined, no matter who it is that rises up.</p>

      <form className="feedback-form" onSubmit={handleSubmit}>

        <label htmlFor="feedback-name">Your Name</label>

        <input type="text" id="feedback-name" placeholder="Enter your name..." value={name} onChange={(e) => setName(e.target.value)} required/>

        <label htmlFor="feedback-message">Your Feedback</label>

        <textarea id="feedback-message" placeholder="Write your feedback here..." value={feedback} onChange={(e) => setFeedback(e.target.value)} rows="6" required/>

        <button type="submit" className="feedback-button">Send Feedback</button>

        {sent && (
          <p className="feedback-success">She devoted herself to the Mongols for the sake of the perishing Merkit tribe.. Even so, she couldn't save the merkits.</p>
        )}

      </form>
    </div>
  );
}