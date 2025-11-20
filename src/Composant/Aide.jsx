import React from 'react';

function Aide() {
  return (
    <div className="aide-box">
      <h2> Aide - Bien utiliser l’application</h2>
      <ul>
        <li><strong>Créer une recette :</strong> Clique sur « + Nouvelle recette » pour ouvrir le formulaire.</li>
        <li><strong>Modifier :</strong> Utilise le bouton « Modifier » sur une carte pour mettre à jour une recette existante.</li>
        <li><strong>Dupliquer :</strong> Le bouton « Dupliquer » crée une copie rapide d’une recette.</li>
        <li><strong>Supprimer :</strong> Le bouton « Supprimer » retire définitivement une recette.</li>
        <li><strong>Filtrer :</strong> Utilise la barre de recherche et le menu catégorie pour affiner la liste.</li>
        <li><strong>Pagination :</strong> Navigue entre les pages en bas de la liste.</li>
        <li><strong>Image :</strong> Tu peux ajouter une image lors de la création ou modification d’une recette.</li>
      </ul>
      <p>Astuce : utilise des noms clairs et des descriptions précises pour faciliter la recherche.</p>
    </div>
  );
}

export default Aide;
