import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  species: "",
  habitat: "",
  rarity: "",
  description: "",
};

function App() {
  const [creatures, setCreatures] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadCreatures(searchTerm = search) {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/creatures?search=${encodeURIComponent(searchTerm)}`
      );

      if (!response.ok) {
        throw new Error("Failed to load creatures");
      }

      const data = await response.json();
      setCreatures(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadCreatures();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

async function handleSubmit(event) {
  event.preventDefault();
  setError("");
  setSuccess("");

  try {
    const response = await fetch(
      editingId ? `/api/creatures/${editingId}` : "/api/creatures",
      {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Could not save creature");
    }

    const action = editingId ? "updated" : "added";
    setFormData(emptyForm);
    setEditingId(null);
    setSuccess(`${data.name} ${action} successfully.`);
    await loadCreatures();
  } catch (err) {
    setError(err.message);
  }
}

  async function handleDelete(creature) {
    if (!window.confirm(`Delete ${creature.name}?`)) {
      return;
    }

    setError("");
    setSuccess("");

    try {
      const response = await fetch(`/api/creatures/${creature._id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete creature");
      }

      setSuccess(`${creature.name} deleted successfully.`);
      await loadCreatures();
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <main>
      <h1>Creature Catalog</h1>
    <form onSubmit={handleSubmit}>
  <label>
    Name
    <input name="name" value={formData.name} onChange={handleChange} required />
  </label>

  <label>
    Species
    <input name="species" value={formData.species} onChange={handleChange} required />
  </label>

  <label>
    Habitat
    <input name="habitat" value={formData.habitat} onChange={handleChange} required />
  </label>

  <label>
    Rarity
    <select name="rarity" value={formData.rarity} onChange={handleChange} required>
      <option value="">Choose rarity</option>
      <option value="common">Common</option>
      <option value="uncommon">Uncommon</option>
      <option value="rare">Rare</option>
    </select>
  </label>

  <label>
    Description
    <textarea
      name="description"
      value={formData.description}
      onChange={handleChange}
    />
  </label>
  <button type="submit">{editingId ? "Update Creature" : "Add Creature"}</button>
  {editingId && (
    <button
      type="button"
      onClick={() => {
        setFormData(emptyForm);
        setEditingId(null);
      }}
    >
      Cancel Edit
    </button>
  )}
</form>
{success && <p role="status">{success}</p>}
    <section>
      <h2>Creatures</h2>
      {loading ? (
        <p>Loading creatures...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : creatures.length === 0 ? (
       <p>No creatures found.</p>
      ) : (
        <ul>
          {creatures.map((creature) => (
            <li key={creature._id}>
              <strong>{creature.name}</strong> — {creature.species}
              <p>Habitat: {creature.habitat}</p>
              <p>Rarity: {creature.rarity}</p>
              <p>{creature.description}</p>
              <button
                type="button"
                onClick={() => {
                  setFormData({
                    name: creature.name,
                    species: creature.species,
                    habitat: creature.habitat,
                    rarity: creature.rarity,
                    description: creature.description || "",
                  });
                  setEditingId(creature._id);
                }}
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(creature)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>    
</main>
  );
}
export default App;