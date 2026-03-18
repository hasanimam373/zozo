Owner avatar
zozo
Public
hasanimam373/zozo
Go to file
t
Name		
hasanimam373
hasanimam373
Add files via upload
c496dcd
 · 
4 months ago
README.md
Add files via upload
4 months ago
auth.css
Add files via upload
4 months ago
auth.html
Add files via upload
4 months ago
auth.js
Add files via upload
4 months ago
cart.html
Add files via upload
4 months ago
checkout.html
Add files via upload
4 months ago
index.html
Add files via upload
4 months ago
order-confirmation.html
Add files via upload
4 months ago
package-lock.json
Add files via upload
4 months ago
package.json
Add files via upload
4 months ago
products.json
Add files via upload
4 months ago
script.js
Add files via upload
4 months ago
search.html
Add files via upload
4 months ago
server.js
Add files via upload
4 months ago
style.css
Add files via upload
4 months ago
zozologo.jpg
Add files via upload
4 months ago
Repository files navigation
README
ZOZO Demo - Backend + Frontend
This project adds a small Node.js backend to the existing static frontend to provide a product search API.

Setup (Windows PowerShell):

cd "d:\intenet website - Copy"
npm install
npm start
Open your browser at http://localhost:3000/index.html and use the search input in the navbar. The server exposes:

GET /api/products — returns all products
GET /api/search?q=term — returns products matching term in name, description, or category
Notes:

The server serves the static frontend files from the project directory.
To change product data, edit products.json.
