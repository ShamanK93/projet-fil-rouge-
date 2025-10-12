import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-light text-center py-4 mt-5">
      <div className="container">
        <p className="mb-2">
          <a href="#" className="text-light me-2">Aide</a> |
          <a href="#" className="text-light me-2">Contact</a> |
          <a href="#" className="text-light me-2">Mentions légales</a> |
          <a href="#" className="text-light">Conditions d'utilisation</a>
        </p>
        <p className="mb-0">&copy; 2025 StreamFlix - Tous droits réservés</p>
      </div>
    </footer>
  );
}

export default Footer;
