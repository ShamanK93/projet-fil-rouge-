import React from "react";
import inceptionImg from "../assets/inception.webp"; // <-- import de l'image

function Hero() {
  return (
    <section
      className="hero d-flex align-items-center text-light"
      style={{
        position: "relative",
        background: `url(${inceptionImg}) center/cover no-repeat`, // <-- utilisation de l'import
        height: "60vh",
      }}
    >
      <div className="overlay position-absolute top-0 start-0 w-100 h-100"></div>
      <div className="container position-absolute top-50 start-50 translate-middle text-center">
        <h1 className="display-4 fw-bold">Inception (2010)</h1>
        <p className="lead">Un voleur qui s'infiltre dans les rêves des autres...</p>
        <div className="d-flex justify-content-center gap-2 mt-3">
          <button className="btn btn-warning btn-lg">Lecture</button>
          <button className="btn btn-outline-light btn-lg">Plus d'infos</button>
          <button className="btn btn-outline-light btn-lg">Ma Liste</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
