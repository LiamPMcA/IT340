import { useCallback, useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/plants";
const emptyForm = {
  commonName: "",
  scientificName: "",
  category: "",
  sunlight: "",
  moisture: "",
  description: "",
  matureSize: "",
  bloomSeason: "",
  nativeRange: "",
  wildlifeBenefits: "",
  imageUrl: ""
};

const splitList = value => value.split(",").map(item => item.trim()).filter(Boolean);

async function readResponse(response, fallbackMessage) {
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || fallbackMessage);
  return data;
}

export default function AdminPage({ onPlantsChanged }) {
  const [plants, setPlants] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const refreshRecords = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL);
      const data = await readResponse(response, "Could not load plant records.");
      setPlants(data.plants);
      return true;
    } catch (loadError) {
      setError(loadError.message || "Could not load plant records.");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshRecords();
  }, [refreshRecords]);

  const updateForm = (event) => {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId("");
    setError("");
    setNotice("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setNotice("");

    const payload = {
      ...form,
      bloomSeason: splitList(form.bloomSeason),
      wildlifeBenefits: splitList(form.wildlifeBenefits)
    };

    try {
      const response = await fetch(
        editingId ? `${API_URL}/${editingId}` : API_URL,
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }
      );
      await readResponse(response, "Could not save this plant.");

      const recordsLoaded = await refreshRecords();
      const catalogLoaded = await onPlantsChanged();
      resetForm();
      setNotice(
        recordsLoaded && catalogLoaded
          ? editingId ? "Plant updated." : "Plant added."
          : "Plant saved, but the catalog could not be refreshed."
      );
    } catch (saveError) {
      setError(saveError.message || "Could not save this plant.");
    } finally {
      setSubmitting(false);
    }
  };

  const editPlant = (plant) => {
    setEditingId(plant._id);
    setForm({
      commonName: plant.commonName || "",
      scientificName: plant.scientificName || "",
      category: plant.category || "",
      sunlight: plant.sunlight || "",
      moisture: plant.moisture || "",
      description: plant.description || "",
      matureSize: plant.matureSize || "",
      bloomSeason: (plant.bloomSeason || []).join(", "),
      nativeRange: plant.nativeRange || "",
      wildlifeBenefits: (plant.wildlifeBenefits || []).join(", "),
      imageUrl: plant.imageUrl || ""
    });
    setError("");
    setNotice("");
  };

  const deletePlant = async (plant) => {
    if (!window.confirm(`Delete ${plant.commonName}? This cannot be undone.`)) return;

    setSubmitting(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`${API_URL}/${plant._id}`, { method: "DELETE" });
      await readResponse(response, "Could not delete this plant.");
      const recordsLoaded = await refreshRecords();
      const catalogLoaded = await onPlantsChanged();
      setNotice(
        recordsLoaded && catalogLoaded
          ? "Plant deleted."
          : "Plant deleted, but the catalog could not be refreshed."
      );
      if (editingId === plant._id) resetForm();
    } catch (deleteError) {
      setError(deleteError.message || "Could not delete this plant.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="admin-page" aria-labelledby="admin-page-title">
      <div className="admin-heading">
        <div>
          <p className="eyebrow dark">ADMIN WORKSPACE</p>
          <h2 id="admin-page-title">Plant management</h2>
          <p className="admin-description">
            Add, update, and remove plant records in the database.
          </p>
        </div>
        <span className="admin-preview-badge">DATABASE CONNECTED</span>
      </div>

      <div className="admin-summary">
        <article className="admin-stat">
          <span>CATALOG RECORDS</span>
          <strong>{plants.length}</strong>
        </article>
        <article className="admin-stat">
          <span>MANAGEMENT ACTIONS</span>
          <strong>Add · Edit · Delete</strong>
        </article>
      </div>

      <div className="admin-layout">
        <section className="admin-panel" aria-labelledby="add-plant-title">
          <p className="eyebrow dark">CATALOG ENTRY</p>
          <h3 id="add-plant-title">{editingId ? "Edit plant" : "Add a plant"}</h3>
          <p className="admin-panel-description">
            Required fields are marked by the browser before saving.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="admin-form-grid">
              <label>
                Common name
                <input name="commonName" value={form.commonName} onChange={updateForm} required maxLength="120" placeholder="e.g. Cardinal Flower" />
              </label>
              <label>
                Scientific name
                <input name="scientificName" value={form.scientificName} onChange={updateForm} required maxLength="160" placeholder="e.g. Lobelia cardinalis" />
              </label>
              <label>
                Plant type
                <select name="category" value={form.category} onChange={updateForm} required>
                  <option value="">Choose a type</option>
                  <option>Perennial</option>
                  <option>Shrub</option>
                  <option>Tree</option>
                  <option>Grass</option>
                  <option>Fern</option>
                </select>
              </label>
              <label>
                Sunlight
                <select name="sunlight" value={form.sunlight} onChange={updateForm} required>
                  <option value="">Choose sunlight</option>
                  <option>Full Sun</option>
                  <option>Part Shade</option>
                  <option>Shade</option>
                </select>
              </label>
              <label>
                Moisture
                <select name="moisture" value={form.moisture} onChange={updateForm} required>
                  <option value="">Choose moisture</option>
                  <option>Dry</option>
                  <option>Average</option>
                  <option>Moist</option>
                </select>
              </label>
              <label>
                Mature size
                <input name="matureSize" value={form.matureSize} onChange={updateForm} placeholder="e.g. 2-4 ft tall" />
              </label>
              <label>
                Bloom season
                <input name="bloomSeason" value={form.bloomSeason} onChange={updateForm} placeholder="Comma-separated, e.g. Spring, Summer" />
              </label>
              <label>
                Native range
                <input name="nativeRange" value={form.nativeRange} onChange={updateForm} placeholder="e.g. Eastern North America" />
              </label>
              <label className="admin-description-field">
                Wildlife benefits
                <input name="wildlifeBenefits" value={form.wildlifeBenefits} onChange={updateForm} placeholder="Comma-separated benefits" />
              </label>
              <label className="admin-description-field">
                Image URL
                <input name="imageUrl" value={form.imageUrl} onChange={updateForm} placeholder="/img/plant-photo.jpg" />
              </label>
              <label className="admin-description-field">
                Description
                <textarea name="description" value={form.description} onChange={updateForm} required maxLength="1000" placeholder="Add a short plant description" rows="3" />
              </label>
            </div>
            {error && <p className="admin-error" role="alert">{error}</p>}
            {notice && <p className="admin-notice" role="status">{notice}</p>}
            <button type="submit" className="admin-save-button" disabled={submitting}>
              {submitting ? "Saving…" : editingId ? "Update plant" : "Save plant"}
            </button>
            {editingId && (
              <button type="button" className="admin-cancel-button" onClick={resetForm} disabled={submitting}>
                Cancel edit
              </button>
            )}
          </form>
        </section>

        <section className="admin-panel admin-records" aria-labelledby="plant-records-title">
          <div className="admin-records-heading">
            <div>
              <p className="eyebrow dark">DATABASE</p>
              <h3 id="plant-records-title">Plant records</h3>
            </div>
            <span>{loading ? "Loading…" : `${plants.length} total`}</span>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th scope="col">Plant</th>
                  <th scope="col">Type</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {plants.map(plant => (
                  <tr key={plant._id}>
                    <td>
                      <strong>{plant.commonName}</strong>
                      <span>{plant.scientificName}</span>
                    </td>
                    <td>{plant.category}</td>
                    <td className="admin-row-actions">
                      <button type="button" onClick={() => editPlant(plant)} disabled={submitting}>Edit</button>
                      <button type="button" onClick={() => deletePlant(plant)} disabled={submitting}>Delete</button>
                    </td>
                  </tr>
                ))}
                {!loading && plants.length === 0 && (
                  <tr>
                    <td colSpan="3" className="admin-empty-row">
                      No records are currently available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </section>
  );
}
