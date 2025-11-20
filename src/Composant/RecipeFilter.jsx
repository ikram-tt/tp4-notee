import React from 'react';

function RecipeFilter({ search, setSearch, category, setCategory }) {
  return (
    <div className="filtre-recette">
      <input
        type="text"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="champ-recherche"
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="champ-categorie"
      >
        <option value="">Toutes catégories</option>
        <option value="entrée">Entrée</option>
        <option value="plat">Plat</option>
        <option value="dessert">Dessert</option>
        <option value="boisson">Boisson</option>
      </select>
    </div>
  );
}

export default RecipeFilter;
