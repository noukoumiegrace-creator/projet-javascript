// src/App.jsx

// useState → stocker des données qui peuvent changer
// useEffect → exécuter du code après l'affichage
import { useState, useEffect } from "react";

// On importe nos composants
import Header from "./components/Header";
import Bande from "./components/Bande";
import Modal from "./components/Modal";

// On importe les données
import images from "./data";

import "./App.css";

function App() {

  // useState crée une variable + une fonction pour la modifier
  // useState("") → valeur initiale = chaîne vide
  const [recherche, setRecherche] = useState("");

  // L'image actuellement ouverte dans la modal (null = fermée)
  const [imageOuverte, setImageOuverte] = useState(null);

  // Récupérer les catégories uniques
  const categories = [...new Set(images.map(img => img.categorie))];

  // Fermer la modal avec Échap
  useEffect(() => {
    function gererTouche(e) {
      if (e.key === "Escape") setImageOuverte(null);
    }
    document.addEventListener("keydown", gererTouche);
    return () => document.removeEventListener("keydown", gererTouche);
  }, []);

  // Filtrer les images selon la recherche
  const resultats = images.filter(img =>
    img.nom.toLowerCase().includes(recherche.toLowerCase()) ||
    img.categorie.toLowerCase().includes(recherche.toLowerCase()) ||
    img.type.toLowerCase().includes(recherche.toLowerCase()) ||
    img.description.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div>

      {/* Barre du haut */}
      <Header recherche={recherche} setRecherche={setRecherche} />

      {/* Zone résultats de recherche : visible seulement si on tape quelque chose */}
      {recherche.trim() !== "" && (
        <div id="resultats">
          <p id="label-resultats">
            {resultats.length} résultat(s) pour : "{recherche}"
          </p>
          <div id="grille-resultats">
            {resultats.map((img, index) => (
              <img
                key={index}
                src={img.fichier}
                alt={img.nom}
                title={img.nom}
                onClick={() => setImageOuverte(img)}
              />
            ))}
            {resultats.length === 0 && (
              <p style={{ color: "#888" }}>Aucune image trouvée.</p>
            )}
          </div>
        </div>
      )}

      {/* La galerie par catégorie */}
      <div id="galerie">
        {categories.map(cat => {
          const imagesDeLaCat = images.filter(img => img.categorie === cat);
          return (
            <div key={cat} className="section-categorie">
              <h2 className="titre-categorie">
                {cat} ({imagesDeLaCat.length})
              </h2>
              {/* On passe les images et la fonction d'ouverture au composant Bande */}
              <Bande
                images={imagesDeLaCat}
                onClicImage={(img) => setImageOuverte(img)}
              />
            </div>
          );
        })}
      </div>

      {/* La modal : visible seulement si imageOuverte n'est pas null */}
      <Modal
        image={imageOuverte}
        onFermer={() => setImageOuverte(null)}
      />

    </div>
  );
}

export default App;