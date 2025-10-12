import React from 'react';
import inception from '../assets/inception.jpg';
import interstellar from '../assets/interstellar.jpg';
import avatar from '../assets/avatar.jpg';
import titanic from '../assets/titanic.jpg';

const films = [
  { title: 'Inception', image: inception },
  { title: 'Interstellar', image: interstellar },
  { title: 'Avatar', image: avatar },
  { title: 'Titanic', image: titanic },
];

function FilmGrid() {
  return (
    <div className="film-grid">
      {films.map((film) => (
        <div key={film.title} className="film-card">
          <img src={film.image} alt={film.title} />
          <h3>{film.title}</h3>
        </div>
      ))}
    </div>
  );
}

export default FilmGrid;
