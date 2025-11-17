# ZOZO Demo - Backend + Frontend

This project adds a small Node.js backend to the existing static frontend to provide a product search API.

Setup (Windows PowerShell):

```powershell
cd "d:\intenet website - Copy"
npm install
npm start
```

Open your browser at `http://localhost:3000/index.html` and use the search input in the navbar. The server exposes:

- `GET /api/products` — returns all products
- `GET /api/search?q=term` — returns products matching `term` in name, description, or category

Notes:
- The server serves the static frontend files from the project directory.
- To change product data, edit `products.json`.
