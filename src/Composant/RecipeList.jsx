import React from 'react';
import RecipeItem from './RecipeItem'; // Assure-toi que le chemin est correct

function RecipeList(props) {
  const { recettes, onEdit, onDuplicate, onDelete } = props;

  return (
    <div className="grille-recettes">
      {recettes.map((r) => (
        <RecipeItem
          key={r.id}
          recipe={r}
          onEdit={onEdit}
          onDuplicate={onDuplicate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default RecipeList;
