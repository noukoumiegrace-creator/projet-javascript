// src/components/Bande.jsx

// useRef  → accéder directement à un élément HTML (comme document.getElementById)
// useEffect → exécuter du code après que React a affiché le composant
import { useRef, useEffect } from "react";

function Bande({ images, onClicImage }) {

  // useRef crée une référence vers l'élément div de la bande
  // C'est l'équivalent React de document.getElementById()
  const bandInnerRef = useRef(null);

  // On triple les images pour la boucle infinie sans saut
  const imagesTriplee = [...images, ...images, ...images];

  // useEffect s'exécute une seule fois après l'affichage du composant
  // C'est ici qu'on lance l'animation
  useEffect(() => {
    const el = bandInnerRef.current; // l'élément div réel
    let position = 0;
    let enPause = false;
    let animationId;

    // Vitesse légèrement aléatoire pour chaque bande
    const vitesse = 0.4 + Math.random() * 0.5;

    // Largeur d'une seule copie (260px carte + 10px gap)
    const largeurUneCopie = images.length * (260 + 10);

    function bouger() {
      if (!enPause) {
        position += vitesse;
        if (position >= largeurUneCopie) position = 0;
        el.style.transform = "translate3d(-" + position + "px, 0, 0)";
      }
      animationId = requestAnimationFrame(bouger);
    }

    // Pause au survol
    const outer = el.parentElement;
    outer.addEventListener("mouseenter", () => { enPause = true; });
    outer.addEventListener("mouseleave", () => { enPause = false; });

    // Démarrer l'animation
    animationId = requestAnimationFrame(bouger);

    // Nettoyage : quand le composant est retiré de la page,
    // on arrête l'animation pour éviter les fuites mémoire
    return () => {
      cancelAnimationFrame(animationId);
    };

  }, []); // [] = exécuter une seule fois au démarrage

  return (
    <div className="bande-outer">
      {/* ref={bandInnerRef} connecte cet élément à notre référence */}
      <div className="bande-inner" ref={bandInnerRef}>

        {/* On parcourt les images et on crée une carte pour chacune */}
        {imagesTriplee.map((img, index) => (
          // "key" est obligatoire en React quand on fait une liste
          // Il sert à identifier chaque élément de manière unique
          <div
            key={index}
            className="carte"
            onClick={() => onClicImage(img)}
          >
            <img src={img.fichier} alt={img.nom} loading="lazy" />
            <div className="carte-nom">{img.nom}</div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Bande;