# 🛒 ZOZO Demo – Full Stack Product Search

![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![AWS](https://img.shields.io/badge/AWS-Deployment-orange)
![Nginx](https://img.shields.io/badge/Nginx-Web%20Server-blue)

---

## 📌 Overview

This project is a full-stack product search web application built using HTML, CSS, JavaScript, and Node.js. It provides a REST-based API for searching products and demonstrates deployment using AWS services with Nginx.

---

## ⚙️ Features

* 🔍 Product search with keyword filtering
* 📦 REST API for product data
* 🌐 Static frontend with dynamic backend integration
* ☁️ Deployment using AWS EC2 and S3
* ⚡ Nginx for serving static files and reverse proxy

---

## 🔧 Tech Stack

* Frontend: HTML, CSS, JavaScript
* Backend: Node.js, Express
* Cloud: AWS EC2, S3
* Web Server: Nginx

---

## 🚀 API Endpoints

* `GET /api/products` → Returns all products
* `GET /api/search?q=term` → Returns filtered products based on search query

---

## 📂 Project Structure

```
project/
 ├── public/ (HTML, CSS, JS files)
 ├── server.js
 ├── products.json
 ├── package.json
 └── README.md
```

---

## 🖥️ Local Setup

```bash
# Clone repository
git clone <your-repo-url>

# Navigate to project
cd project

# Install dependencies
npm install

# Start server
npm start
```

Open in browser:
👉 [http://localhost:3000](http://localhost:3000)

---

## ☁️ Deployment (AWS + Nginx)

### 1. Launch EC2 Instance

* Create EC2 instance (Ubuntu recommended)
* Allow ports: 22 (SSH), 80 (HTTP)

### 2. Install Dependencies

```bash
sudo apt update
sudo apt install nodejs npm nginx -y
```

### 3. Upload Project

```bash
git clone <your-repo-url>
cd project
npm install
```

### 4. Run Backend

```bash
node server.js
```

### 5. Configure Nginx

Edit config:

```bash
sudo nano /etc/nginx/sites-available/default
```

Add:

```nginx
server {
    listen 80;

    location / {
        root /home/ubuntu/project;
        index index.html;
    }

    location /api/ {
        proxy_pass http://localhost:3000;
    }
}
```

Restart Nginx:

```bash
sudo systemctl restart nginx
```

---

### 6. (Optional) Deploy Frontend on S3

* Upload static files to S3 bucket
* Enable static website hosting
* Use bucket URL for frontend

---

## 📊 Outcome

This project demonstrates full-stack development along with real-world deployment using AWS and Nginx, showcasing both backend API development and scalable hosting practices.

---

## 📄 License

This project is for educational purposes.
