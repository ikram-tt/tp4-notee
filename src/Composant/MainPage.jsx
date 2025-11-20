import React, { useState } from 'react';
import RecipeList from './RecipeList'; 
import RecipeForm from './RecipeForm';
import RecipeFilter from './RecipeFilter';
import Pagination from './Pagination';
import '../App.css';

function MainPage() {
  const [recettes, setRecettes] = useState([
    {
      id: 1,
      image: 'image.png',
      nom: 'Tacos méditerranéens',
      categorie: 'Plat',
      description: 'Tacos légers et parfumés.',
      ingredients: ['Tortilla', 'Poulet', 'Tomate', 'Feta'],
      difficulte: 4,
      dateCreation: '11/19/2025, 12:47:37 PM'
    },
    {
      id: 2,
      image: 'image copy 2.png',
      nom: 'Smoothie mangue',
      categorie: 'Boisson',
      description: 'Boisson fraîche et fruitée.',
      ingredients: ['Mangue', 'Lait d\'amande', 'Miel'],
      difficulte: 1,
      dateCreation: '11/19/2025, 12:47:37 PM'
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState('create');
  const [selectedRecette, setSelectedRecette] = useState(null);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  // Filtrage
  const filteredRecettes = recettes.filter((r) =>
    r.nom.toLowerCase().includes(search.toLowerCase()) &&
    (category === '' || r.categorie.toLowerCase() === category.toLowerCase())
  );

  // Ouvrir formulaire
  const openCreateForm = () => {
    setFormType('create');
    setSelectedRecette(null);
    setShowForm(true);
  };

  // Modifier
  const handleEdit = (r) => {
    setFormType('edit');
    setSelectedRecette(r);
    setShowForm(true);
  };

  // Dupliquer
  const handleDuplicate = (r) => {
    const copie = {
      ...r,
      id: Date.now(),
      nom: r.nom + ' (copie)',
      dateCreation: new Date().toLocaleString()
    };
    setRecettes([copie, ...recettes]);
  };

  // Supprimer
  const handleDelete = (id) => {
    setRecettes(recettes.filter((r) => r.id !== id));
  };

  // Enregistrer
  const handleSave = (data) => {
    if (formType === 'create') {
      const nouvelle = {
        ...data,
        id: Date.now(),
        dateCreation: new Date().toLocaleString(),
        image: data.image ? URL.createObjectURL(data.image) : 'image.png'
      };
      setRecettes([nouvelle, ...recettes]);
    } else {
      setRecettes(recettes.map((r) => r.id === selectedRecette.id ? { ...r, ...data } : r));
    }
  };

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;
  const indexStart = (currentPage - 1) * itemsPerPage;
  const indexEnd = indexStart + itemsPerPage;
  const paginatedRecettes = filteredRecettes.slice(indexStart, indexEnd);
  const totalPages = Math.ceil(filteredRecettes.length / itemsPerPage);

  return (
    <div className="application">
      <h1>🍽️ Creative Recipe Builder</h1>
      <button className="btn" onClick={openCreateForm}>+ Nouvelle recette</button>

      <RecipeFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      <RecipeList
        recettes={paginatedRecettes}
        onEdit={handleEdit}
        onDuplicate={handleDuplicate}
        onDelete={handleDelete}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      <RecipeForm
        show={showForm}
        close={() => setShowForm(false)}
        save={handleSave}
        type={formType}
        data={selectedRecette}
      />
    </div>
  );
}

export default MainPage;
