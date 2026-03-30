// src/components/Modal.jsx

// Ce composant reçoit :
// - "image" : l'image à afficher (ou null si fermée)
// - "onFermer" : la fonction à appeler pour fermer

function Modal({ image, onFermer }) {

  // Si "image" est null, on n'affiche rien du tout
  if (!image) return null;

  return (
    // Le fond sombre derrière la fenêtre
    // Si on clique sur le fond (pas sur le contenu), on ferme
    <div id="modal" onClick={onFermer}>

      {/* stopPropagation empêche le clic sur le contenu de fermer la modal */}
      <div id="modal-contenu" onClick={(e) => e.stopPropagation()}>

        <button id="fermer-modal" onClick={onFermer}>✕ Fermer</button>

        <img src={image.fichier} alt={image.nom} id="modal-image" />

        <div id="modal-infos">
          <h2>{image.nom}</h2>
          <p><strong>Catégorie :</strong> {image.categorie}</p>
          <p><strong>Type :</strong> {image.type}</p>
          <p><strong>Taille :</strong> {image.taille}</p>
          <p><strong>Dimensions :</strong> {image.dimensions}</p>
          <p><strong>Description :</strong> {image.description}</p>
        </div>

      </div>
    </div>
  );
}

export default Modal;