import { useEffect, useState } from "react";
import Login from "./components/login.jsx";
import Register from "./components/register.jsx";

const emptyForm = {
  name: "",
  species: "",
  category: "Other",
  description: "",
};

const plantCategories = [
  "Houseplant",
  "Flowering",
  "Succulent",
  "Herb",
  "Tree",
  "Other",
];

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    Boolean(localStorage.getItem("token")),
  );
  const [authView, setAuthView] = useState("login");
  const [authMessage, setAuthMessage] = useState("");
  const [plants, setPlants] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function getAuthHeaders() {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    setAuthView("login");
  }

  async function loadPlants(searchTerm = search, selectedCategory = categoryFilter) {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.set("search", searchTerm);
      if (selectedCategory) params.set("category", selectedCategory);
      const response = await fetch(
        `/api/plants?${params.toString()}`,
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to load plants");
      }
      setPlants(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPlants();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  //create plant/update
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `/api/plants/${editingId}` : "/api/plants";

    try {
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to save plant");
      }

      setFormData(emptyForm);
      setEditingId(null);
      setMessage(
        editingId
          ? "Plant updated successfully!"
          : "Plant created successfully!",
      );
      await loadPlants();
    } catch (err) {
      setError(err.message);
    }
  }

  //edit plant
  function handleEdit(plant) {
    setEditingId(plant._id);
    setFormData({
      name: plant.name,
      species: plant.species,
      category: plant.category || "Other",
      description: plant.description,
    });
    setMessage("");
    setError("");
  }

  //delete plant
  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this plant?")) return;
    setError("");
    setMessage("");

    try {
      const response = await fetch(`/api/plants/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Failed to delete plant");
      }

      setMessage("Plant deleted successfully!");
      await loadPlants();
      if (editingId === id) {
        cancelEdit();
      }
    } catch (err) {
      setError(err.message);
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setFormData(emptyForm);
    setMessage("");
    setError("");
  }

  //search
  function handleSearch(event) {
    const value = event.target.value;
    setSearch(value);
    loadPlants(value, categoryFilter);
  }

  function handleCategoryFilter(event) {
    const value = event.target.value;
    setCategoryFilter(value);
    loadPlants(search, value);
  }

  return (
    <main className="container">
      {isAuthenticated ? (
        <button type="button" onClick={handleLogout}>
          Logout
        </button>
      ) : (
        <section>
          {authMessage && <p className="success" role="status">{authMessage}</p>}
          {authView === "login" ? (
            <>
              <Login
                onLogin={() => {
                  setIsAuthenticated(true);
                  setAuthMessage("");
                }}
              />
              <button
                type="button"
                onClick={() => {
                  setAuthView("register");
                  setAuthMessage("");
                }}
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              <Register
                onRegistered={() => {
                  setAuthView("login");
                  setAuthMessage("Registration successful. Please log in.");
                }}
              />
              <button
                type="button"
                onClick={() => {
                  setAuthView("login");
                  setAuthMessage("");
                }}
              >
                Back to Login
              </button>
            </>
          )}
        </section>
      )}
        <header className="hero">
            <p className="hero-text">Plant Management</p>
            <h1>Plant Catalog</h1>
            <p>Search, create, update, or delete plant records.</p>
        </header>

        <section className="panel">
            <h2>{editingId ? "Edit Plant" : "Add Plant"}</h2>
            <form onSubmit={handleSubmit} className="plant-form">
                <label>
                    Name:
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label>
                    Species:
                    <input
                        type="text"
                        name="species"
                        value={formData.species}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label>
                    Category:
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    >
                        {plantCategories.map((category) => (
                            <option key={category} value={category}>{category}</option>
                        ))}
                    </select>
                </label>
                <label className="wide">
                    Description:
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={3}
                        required
                    />
                </label>
                <div className="form-actions wide">
                <button type="submit"> {editingId ? "Save Plant" : "Add Plant"} </button>
                    {editingId && (
                        <button type="button" onClick={cancelEdit} className="cancel-button">
                            Cancel
                        </button>
                    )}
                </div>
            </form>
            {message && <p className="success" role="status">{message}</p>}
            {error && <p className="error" role="alert">{error}</p>}
        </section>

        <section className="catalog">
            <div className="catalog-header">
                <div>
                    <h2>Plant Catalog</h2>
                    <p>All plants in the database</p>
                </div>
                <input
                className="search"
                type="search"
                placeholder="Search by name, species, or description"
                value={search}
                onChange={handleSearch}
                />
                <label>
                    Category:
                    <select value={categoryFilter} onChange={handleCategoryFilter}>
                        <option value="">All categories</option>
                        {plantCategories.map((category) => (
                            <option key={category} value={category}>{category}</option>
                        ))}
                    </select>
                </label>
            </div>
            {loading ? (
                <p>Loading plants...</p>
            ) : error ? (
                <p className="error" role="alert">{error}</p>
            ) : plants.length === 0 ? (
                <p>No plants found.</p>
            ) : (
                <ul className="plant-list">
                    {plants.map((plant) => (
                        <li key={plant._id} className="plant-card">
                            <h3>{plant.name}</h3>
                            <p><strong>Species:</strong> {plant.species}</p>
                            <p><strong>Category:</strong> {plant.category || "Other"}</p>
                            <p><strong>Description:</strong> {plant.description}</p>
                            <div className="card-actions">
                                <button onClick={() => handleEdit(plant)}>Edit</button>
                                <button onClick={() => handleDelete(plant._id)} className="delete-button">Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
        <section className="footer">
            <p>Created by Neville</p>
        </section>
    </main>
  );
}

export default App;