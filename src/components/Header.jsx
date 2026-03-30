// src/components/Header.jsx

// En React, chaque fichier est un "composant"
// Un composant est une fonction qui retourne du HTML (qu'on appelle JSX)

// On reçoit "recherche" et "setRecherche" depuis le parent (App.jsx)
// C'est ce qu'on appelle des "props" (propriétés)
function Header({ recherche, setRecherche }) {
  return (
    <div id="header">
      <h1>Galerie d'images</h1>

      {/* Le champ de recherche */}
      {/* onChange se déclenche à chaque frappe */}
      {/* e.target.value = le texte tapé */}
      <input
        type="text"
        placeholder="Rechercher par nom, type, catégorie..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />
    </div>
  );
}

export default Header;