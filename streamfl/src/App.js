import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FilmSection from "./components/FilmSection";
import Footer from "./components/Footer";
import CustomModal from "./components/CustomModal";
import Quiz from "./components/Quiz"; // nouvelle page Quiz

function App() {
  const [lightMode, setLightMode] = useState(false);

  const toggleTheme = () => {
    setLightMode(!lightMode);
    document.body.classList.toggle("light-mode");
  };

  return (
    <Router>
      <Navbar />
      
      <button
        onClick={toggleTheme}
        className="btn btn-warning position-fixed bottom-0 end-0 m-3"
      >
        {lightMode ? "Mode sombre" : "Mode clair"}
      </button>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <main className="container my-5">
                <FilmSection title="Tendances actuelles" />
                <FilmSection title="Recommandés pour vous" />
                <FilmSection title="Nouveautés" />
              </main>
            </>
          }
        />
        <Route path="/quiz" element={<Quiz />} />
      </Routes>

      <Footer />
      <CustomModal />
    </Router>
  );
}

export default App;
