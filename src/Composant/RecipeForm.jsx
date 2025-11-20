import React, { useState, useEffect } from 'react';

function RecipeForm({ show, close, save, type, data }) {
  const [nom, setNom] = useState('');
  const [categorie, setCategorie] = useState('plat');
  const [ingredients, setIngredients] = useState([]);
  const [ing, setIng] = useState('');
  const [difficulte, setDifficulte] = useState(1);
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);

  useEffect(() => {
    if (type === 'edit' && data) {
      setNom(data.nom || '');
      setCategorie(data.categorie || 'plat');
      setIngredients(data.ingredients || []);
      setDifficulte(data.difficulte || 1);
      setDescription(data.description || '');
      setImage(null);
    }
  }, [type, data]);

  const ajouterIngredient = () => {
    if (ing.trim()) {
      setIngredients([...ingredients, ing.trim()]);
      setIng('');
    }
  };

  const supprimerIngredient = (i) => {
    setIngredients(ingredients.filter((_, index) => index !== i));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const recette = {
      nom,
      categorie,
      ingredients,
      difficulte,
      description,
      image,
    };
    save(recette);
    close();
  };

  if (!show) return null;

  return (
    <div className="modale">
      <div className="modale-box">
        <h2>{type === 'edit' ? 'Modifier la recette' : 'Nouvelle recette'}</h2>
        <form onSubmit={handleSubmit}>
          <label>Nom *</label>
          <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} required />

          <label>Catégorie</label>
          <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
            <option value="entrée">Entrée</option>
            <option value="plat">Plat</option>
            <option value="dessert">Dessert</option>
            <option value="boisson">Boisson</option>
          </select>

          <label>Ingrédients</label>
          {ingredients.map((item, i) => (
            <div key={i}>
              {item} <button type="button" onClick={() => supprimerIngredient(i)}>Suppr</button>
            </div>
          ))}
          <input type="text" value={ing} onChange={(e) => setIng(e.target.value)} placeholder="Ajouter ingrédient" />
          <button type="button" onClick={ajouterIngredient}>+ Ajouter ingrédient</button>

          <label>Difficulté (1–5)</label>
          <input type="range" min="1" max="5" value={difficulte} onChange={(e) => setDifficulte(+e.target.value)} />
          <span>{difficulte}</span>

          <label>Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />

          <label>Image</label>
          <input type="file" onChange={(e) => setImage(e.target.files[0])} />

          <button type="submit">Enregistrer</button>
          <button type="button" onClick={close}>Annuler</button>
        </form>
      </div>
    </div>
  );
}

export default RecipeForm;
