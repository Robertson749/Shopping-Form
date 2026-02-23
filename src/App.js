import React, { useState } from 'react';
import './App.css';

function App() {
  // Initial shopping items with categories
  const initialItems = [
    { id: 1, name: 'Milk', category: 'Dairy', completed: false },
    { id: 2, name: 'Eggs', category: 'Dairy', completed: false },
    { id: 3, name: 'Bread', category: 'Bakery', completed: false },
    { id: 4, name: 'Apples', category: 'Produce', completed: false },
    { id: 5, name: 'Bananas', category: 'Produce', completed: false },
    { id: 6, name: 'Chicken Breast', category: 'Meat', completed: false },
    { id: 7, name: 'Ground Beef', category: 'Meat', completed: false },
    { id: 8, name: 'Cheddar Cheese', category: 'Dairy', completed: false },
  ];

  // State management
  const [items, setItems] = useState(initialItems);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('Dairy');

  // Get unique categories from items
  const categories = ['All', ...new Set(items.map(item => item.category))];

  // Handle search input change (controlled component)
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Handle filter change (controlled component)
  const handleFilterChange = (e) => {
    setFilterCategory(e.target.value);
  };

  // Handle new item name input change (controlled component)
  const handleNewItemNameChange = (e) => {
    setNewItemName(e.target.value);
  };

  // Handle new item category change (controlled component)
  const handleNewItemCategoryChange = (e) => {
    setNewItemCategory(e.target.value);
  };

  // Handle form submission to add new item
  const handleAddItem = (e) => {
    e.preventDefault();

    // Validate input
    if (newItemName.trim() === '') {
      alert('Please enter an item name');
      return;
    }

    // Check if item already exists
    if (items.some(item => item.name.toLowerCase() === newItemName.toLowerCase())) {
      alert('This item already exists in your shopping list');
      return;
    }

    // Create new item
    const newItem = {
      id: Math.max(...items.map(item => item.id), 0) + 1,
      name: newItemName.trim(),
      category: newItemCategory,
      completed: false,
    };

    // Add item to list
    setItems([...items, newItem]);

    // Clear form
    setNewItemName('');
    setNewItemCategory('Dairy');
  };

  // Handle marking item as completed
  const handleToggleComplete = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  // Handle deleting an item
  const handleDeleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  // Filter items based on search and category
  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="App">
      <header className="app-header">
        <h1>Shopping List</h1>
        <p>Manage your shopping items efficiently</p>
      </header>

      <main className="app-main">
        {/* Search Bar */}
        <section className="search-section">
          <h2>Search Items</h2>
          <input
            type="text"
            placeholder="Search items by name..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
            aria-label="Search shopping items"
          />
          {searchTerm && (
            <p className="search-info">
              Found {filteredItems.length} item(s) matching "{searchTerm}"
            </p>
          )}
        </section>

        {/* Filter Section */}
        <section className="filter-section">
          <h2>Filter by Category</h2>
          <select
            value={filterCategory}
            onChange={handleFilterChange}
            className="filter-select"
            aria-label="Filter items by category"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </section>

        {/* Add New Item Form */}
        <section className="form-section">
          <h2>Add New Item</h2>
          <form onSubmit={handleAddItem} className="add-item-form">
            <div className="form-group">
              <label htmlFor="itemName">Item Name:</label>
              <input
                id="itemName"
                type="text"
                value={newItemName}
                onChange={handleNewItemNameChange}
                placeholder="Enter item name..."
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="itemCategory">Category:</label>
              <select
                id="itemCategory"
                value={newItemCategory}
                onChange={handleNewItemCategoryChange}
                className="form-select"
              >
                <option value="Dairy">Dairy</option>
                <option value="Bakery">Bakery</option>
                <option value="Produce">Produce</option>
                <option value="Meat">Meat</option>
                <option value="Pantry">Pantry</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <button type="submit" className="submit-button">
              Add Item
            </button>
          </form>
        </section>

        {/* Shopping List Display */}
        <section className="items-section">
          <h2>
            Items {filterCategory !== 'All' && `in ${filterCategory}`}
            {searchTerm && ` (Search: "${searchTerm}")`}
          </h2>

          {filteredItems.length === 0 ? (
            <p className="no-items-message">
              {searchTerm || filterCategory !== 'All'
                ? 'No items match your search or filter criteria.'
                : 'No items in your shopping list.'}
            </p>
          ) : (
            <ul className="items-list">
              {filteredItems.map(item => (
                <li key={item.id} className={`item ${item.completed ? 'completed' : ''}`}>
                  <div className="item-content">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => handleToggleComplete(item.id)}
                      className="item-checkbox"
                      aria-label={`Mark ${item.name} as completed`}
                    />
                    <div className="item-details">
                      <span className="item-name">{item.name}</span>
                      <span className="item-category">{item.category}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    className="delete-button"
                    aria-label={`Delete ${item.name}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}

          {items.length > 0 && (
            <p className="items-summary">
              Total items: {items.length} | Completed: {items.filter(item => item.completed).length}
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
