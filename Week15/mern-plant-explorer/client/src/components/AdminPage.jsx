export default function AdminPage({ plants }) {
  return (
    <section className="admin-page" aria-labelledby="admin-page-title">
      <div className="admin-heading">
        <div>
          <p className="eyebrow dark">ADMIN WORKSPACE</p>
          <h2 id="admin-page-title">Plant management</h2>
          <p className="admin-description">
            Preview of the catalog tools. Changes are not enabled.
          </p>
        </div>
        <span className="admin-preview-badge">UI PREVIEW</span>
      </div>

      <div className="admin-summary">
        <article className="admin-stat">
          <span>CATALOG RECORDS</span>
          <strong>{plants.length}</strong>
        </article>
        <article className="admin-stat">
          <span>MANAGEMENT ACTIONS</span>
          <strong>Preview only</strong>
        </article>
      </div>

      <div className="admin-layout">
        <section className="admin-panel" aria-labelledby="add-plant-title">
          <p className="eyebrow dark">CATALOG ENTRY</p>
          <h3 id="add-plant-title">Add a plant</h3>
          <p className="admin-panel-description">
            Fields are shown as a layout example and do not save data.
          </p>

          <div className="admin-form-grid">
            <label>
              Common name
              <input disabled placeholder="e.g. Cardinal Flower" />
            </label>
            <label>
              Scientific name
              <input disabled placeholder="e.g. Lobelia cardinalis" />
            </label>
            <label>
              Plant type
              <select disabled defaultValue="">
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
              <select disabled defaultValue="">
                <option value="">Choose sunlight</option>
                <option>Full Sun</option>
                <option>Part Shade</option>
                <option>Shade</option>
              </select>
            </label>
            <label className="admin-description-field">
              Description
              <textarea disabled placeholder="Add a short plant description" rows="3" />
            </label>
          </div>
          <button type="button" className="admin-save-button" disabled>
            Save plant
          </button>
        </section>

        <section className="admin-panel admin-records" aria-labelledby="plant-records-title">
          <div className="admin-records-heading">
            <div>
              <p className="eyebrow dark">DATABASE</p>
              <h3 id="plant-records-title">Plant records</h3>
            </div>
            <span>{plants.length} total</span>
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
                      <button type="button" disabled>Edit</button>
                      <button type="button" disabled>Delete</button>
                    </td>
                  </tr>
                ))}
                {plants.length === 0 && (
                  <tr>
                    <td colSpan="3" className="admin-empty-row">
                      No records are currently loaded.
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
