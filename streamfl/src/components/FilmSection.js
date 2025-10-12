import React from "react";

// Import des images
import darkKnightImg from "../assets/darknight.webp";
import interstellarImg from "../assets/Interstellar_film_poster.jpg";
import pulpFictionImg from "../assets/pulp_fiction.jpg";
import inceptionImg from "../assets/inception.webp";
import matrixImg from "../assets/matrix.jpeg";
import forrestGumpImg from "../assets/forrest_gump.jpg";

// Les sections peuvent recevoir un titre et un tableau de films
const filmsData = {
  "Tendances actuelles": [
    { title: "The Dark Knight (2008)", img: darkKnightImg, text: "Durée : 2h32 | Note : 4.8/5 | Genres : Action, Crime, Drama" },
    { title: "Interstellar (2014)", img: interstellarImg, text: "Durée : 2h49 | Note : 4.7/5 | Genres : Sci-Fi, Drama" },
    { title: "Pulp Fiction (1994)", img: pulpFictionImg, text: "Durée : 2h34 | Note : 4.6/5 | Genres : Crime, Drama" },
  ],
  "Recommandés pour vous": [
    { title: "Inception (2010)", img: inceptionImg, text: "Durée : 2h28 | Note : 4.5/5 | Genres : Sci-Fi, Thriller" },
    { title: "The Matrix (1999)", img: matrixImg, text: "Durée : 2h16 | Note : 4.5/5 | Genres : Action, Sci-Fi" },
    { title: "Forrest Gump (1994)", img: forrestGumpImg, text: "Durée : 2h22 | Note : 4.4/5 | Genres : Drama, Romance" },
  ],
  "Nouveautés": [
    { title: "Interstellar (2014)", img: interstellarImg, text: "Durée : 2h49 | Note : 4.7/5 | Genres : Sci-Fi, Drama" },
    { title: "The Dark Knight (2008)", img: darkKnightImg, text: "Durée : 2h32 | Note : 4.8/5 | Genres : Action, Crime, Drama" },
    { title: "Inception (2010)", img: inceptionImg, text: "Durée : 2h28 | Note : 4.5/5 | Genres : Sci-Fi, Thriller" },
  ],
};

function FilmSection({ title }) {
  const films = filmsData[title];

  return (
    <section aria-labelledby={title.replace(/\s/g, "")}>
      <h2 className="mb-3">{title}</h2>
      <div className="row g-4">
        {films.map((film, index) => (
          <article key={index} className="col-md-4">
            <div className="card h-100">
              <img src={film.img} className="card-img-top" alt={`Affiche de ${film.title}`} />
              <div className="card-body">
                <h3 className="card-title h5">{film.title}</h3>
                <p className="card-text">{film.text}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FilmSection;
