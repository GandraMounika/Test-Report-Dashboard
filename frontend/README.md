# 🧭 Test Report Dashboard

A full-stack **Test Report Dashboard** for browsing, viewing, and downloading test result files.  
It features a responsive React frontend and an Express.js backend with a simulated file system for demonstration.

---

## 🚀 Features

✅ **Browse** folders and files in a structured view  
✅ **Switch** between list and grid layouts  
✅ **Sort** by name or last modified date  
✅ **Search** across all folders and subfolders  
✅ **View** file content in a modal  
✅ **Right-click context menu** with “Download” and “View Details” options  
✅ **Dynamic fake data** generation in backend for testing  
✅ **Dockerized setup** — run frontend & backend using Docker Compose  

---

## 🧩 Tech Stack

**Frontend:**  
- React.js  
- CSS (Responsive design)  

**Backend:**  
- Node.js (Express)  
- File System (fs) module  
- Archiver (for folder zipping)  

**Deployment:**  
- Docker & Docker Compose  

---

## 🏗️ Project Structure

```
testreportdashboard/
│
├── backend/
│   ├── server.js          # Express backend
│   ├── package.json
│   ├── Dockerfile
│   └── data/              # Auto-generated fake file system
│
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API service calls
│   │   ├── App.js         # Main React app
│   │   └── App.css
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml     # Orchestrates frontend + backend
└── test_dashboard.sh      # Test script for API endpoints
```

---

## ⚙️ Setup Instructions

### 1️⃣ Prerequisites
- Node.js (if running manually)
- Docker & Docker Compose (for containerized setup)

---

### 2️⃣ Running with Docker

From the root project directory:

```bash
docker-compose up -d
```

- Backend runs on **http://localhost:5000**
- Frontend runs on **http://localhost:3000**

To rebuild after code changes:
```bash
docker-compose down
docker-compose build
docker-compose up -d
```

---

### 3️⃣ Running Manually (without Docker)

**Backend:**
```bash
cd backend
npm install
node server.js
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

---

## 🧪 Test Script

You can test backend APIs with:
```bash
bash test_dashboard.sh
```

This script demonstrates:
- Listing directories  
- Viewing file content  
- Downloading files/folders  

---

## 🧰 API Endpoints

| Method | Endpoint | Description |
|--------|-----------|-------------|
| GET | `/api/list?path=/data` | Lists folder contents |
| GET | `/api/file?path=<file>` | Fetches file content |
| GET | `/api/download?path=<path>` | Downloads file or folder |

---

## 📦 Dockerized Components

- **Frontend Container:** Built using multi-stage build (Node + Nginx)  
- **Backend Container:** Runs Express app on port 5000  
- **Data Volume:** `./backend/data:/app/data` ensures persistence  
