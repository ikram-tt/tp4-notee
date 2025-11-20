import React from 'react';

function RecipeItem(props) {
  const r = props.recipe;

  return (
    <div className="carte">
      <img src={r.image} alt={r.nom} className="carte-image" />

      <div className="carte-contenu">
        <span className="categorie">{r.categorie}</span>
        <h2 className="titre">{r.nom}</h2>
        <p className="description">{r.description}</p>

        <div className="ingredients">
          {r.ingredients.map((ing, i) => (
            <button key={i} className="ingredient">{ing}</button>
          ))}
        </div>

        <div className="infos">
          <span className="difficulte">Difficulté{'🔥'.repeat(r.difficulte)}</span>
          <p className="date">Créée : {r.dateCreation}</p>
        </div>

        <div className="actions">
          <button className="btn modifier" onClick={() => props.onEdit(r)}>Modifier</button>
          <button className="btn dupliquer" onClick={() => props.onDuplicate(r)}>Dupliquer</button>
          <button className="btn supprimer" onClick={() => props.onDelete(r.id)}>Supprimer</button>
        </div>
      </div>
    </div>
  );
}

export default RecipeItem;
