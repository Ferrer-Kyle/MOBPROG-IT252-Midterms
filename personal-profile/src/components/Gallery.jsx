import { useState } from "react";
import { Link } from "react-router-dom";
import "./Gallery.css";

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  const images = [
    {
      id: 1,
      src: "/deregene.png",
      description: "My first artwork."
    },
    {
      id: 2,
      src: "/deregene.png",
      description: "A study of colors and lighting."
    },
    {
      id: 3,
      src: "/deregene.png",
      description: "Character design practice."
    },
    {
      id: 4,
      src: "/deregene.png",
      description: "Background illustration."
    },
    {
      id: 5,
      src: "/deregene.png",
      description: "Sketch page."
    },
    {
      id: 6,
      src: "/deregene.png",
      description: "Finished commission."
    }
  ];

  return (
    <div className="gallery-page">

      <div className="navbar">
        <img
          src="/deregene.png"
          alt=""
          className="nav-image1"
        />

        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>

        <img
          src="/khuu.png"
          alt=""
          className="nav-image2"
        />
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