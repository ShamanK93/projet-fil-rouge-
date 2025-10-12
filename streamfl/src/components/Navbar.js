import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container-fluid">
        {/* Remplace <a> par <Link> */}
        <Link className="navbar-brand" to="/">StreamFlix</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><Link className="nav-link" to="/">Accueil</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/films">Films</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/series">Séries</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/quiz">Quiz Cinéma</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
