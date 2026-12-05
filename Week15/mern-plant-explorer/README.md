# Native Plant Explorer — MERN Stack

A classroom-ready MERN application demonstrating these features:
1. **Advanced search** — searches common name, scientific name, and description.
2. **Multiple filters** — category, sunlight, and moisture can be combined.
3. **Sorting** — sort by common name (A–Z / Z–A) or newest additions.
4. **Plant details** — cards open a detail view with mature size, bloom season, native range, and wildlife benefits.

The app uses React + Vite, Express, MongoDB, and Mongoose. It includes sample native-plant data, responsive styling, loading states, and API error handling as supporting implementation details.

# Requirements
- Node.js 18+
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

# Project structure
```
mern-plant-explorer/
  server/
    models/Plant.js
    routes/plants.js
    scripts/seed.js
    .env.example
    package.json
    server.js
  client/
    src/
      components/PlantCard.jsx
      App.jsx
      main.jsx
      styles.css
    index.html
    package.json
    vite.config.js
```

# 1. Start MongoDB
For a local MongoDB installation, start the MongoDB service. The default connection used below is:
`mongodb://127.0.0.1:27017/native_plant_explorer`

# 2. Configure and start the backend
From the `mern-plant-explorer` project root, copy the server environment example:
```powershell
Copy-Item .\server\.env.example .\server\.env
```

Then open a terminal in `server` and run:
```powershell
npm install
npm run seed
npm run dev
```
The API runs at `http://localhost:5000`.

If you use MongoDB Atlas, replace `MONGODB_URI` in `server/.env` with your Atlas connection string.

# 3. Start the React frontend
Open a second terminal in `client`:
```bash
npm install
npm run dev
```
Open the URL printed by Vite (normally `http://localhost:5173`).

# API
- `GET /api/plants` — returns plants; supports `search`, `category`, `sunlight`, `moisture`, and `sort` query parameters.
- `GET /api/plants/:id` — returns one plant, including mature size, bloom season, native range, and wildlife benefits.
- `GET /api/health` — health check.

Example:
```
GET /api/plants?search=coneflower&category=Perennial&sunlight=Full%20Sun&moisture=Dry&sort=name-asc
```

# Notes
- The React UI stores filter state and sends it to the API.
- The Express route builds a MongoDB query from all active filters, so filters are combined with AND logic.
- Search uses a case-insensitive regular expression across three text fields.
- Sorting is performed by MongoDB before results are returned.
- The seed script is safe to rerun: it replaces the sample collection with the included demonstration records.

This is a starter, not a production deployment. For production, add authentication, input validation, rate limiting, pagination, and deployment-specific CORS settings.
