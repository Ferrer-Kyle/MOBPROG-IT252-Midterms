import { useState } from "react";
import { Link } from "react-router-dom";
import "./Gallery.css";

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  const images = [
    {
      id: 1,
      src: "/pangit.jpg",
      description: "My siblings, whom I'm proud of."
    },
    {
      id: 2,
      src: "/toru.jpg",
      description: "My family's 2nd dog, Toru."
    },
    {
      id: 3,
      src: "/fam.jpg",
      description: "My family, whom I love."
    },
    {
      id: 4,
      src: "/goats.jpg",
      description: "My Zen and Jayciel, whom I cherish the most."
    },
    {
      id: 5,
      src: "/star.jpg",
      description: "My friends, whom I all adore and admire."
    },
    {
      id: 6,
      src: "/bros.jpg",
      description: "My friends, whom I'm thankful for."
    }
  ];

  return (
    <div className="gallery-page">

      <div className="navbar">
        <img src="/deregene.png" alt="proj-pic1" className="nav-image1"/>

        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>

        <img src="/khuu.png" alt="proj-pic2" className="nav-image2"/>
      </div>

      <h1 className="gallery-title">Gallery</h1>

      <div className="gallery-grid">
        {images.map((image) => (
          <div
            key={image.id}
            className="gallery-card"
            onClick={() =>
              setSelected(
                selected === image.id ? null : image.id
              )
            }
          >
            <img
              src={image.src}
              alt=""
              className="gallery-image"
            />

            {selected === image.id && (
              <div className="gallery-description">
                {image.description}
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}