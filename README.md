<div align="center">

![Task Submission Portal Banner](assets/banner.svg)

<br/>

[![Live on Vercel](https://img.shields.io/badge/Live_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://flask-mongodb-task-portal.vercel.app)
[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-3.x-009688?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![PyMongo](https://img.shields.io/badge/PyMongo-4.x-FF6F00?style=for-the-badge&logo=python&logoColor=white)](https://pymongo.readthedocs.io/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)

**A clean, modern full-stack task submission portal powered by Flask, Vanilla JavaScript, and MongoDB.**

[Live Demo](https://flask-mongodb-task-portal.vercel.app) | [Overview](#overview) | [Architecture](#architecture) | [Project Structure](#project-structure) | [Quick Start](#quick-start) | [Vercel Deployment](#vercel-deployment) | [API Reference](#api-reference) | [Database Schema](#database-schema)

</div>

---

## Overview

> [!NOTE]
> **Task Submission Portal** provides a browser-based form that collects task details asynchronously via the Fetch API and persists validated JSON payloads into a MongoDB collection.

| Capability | Description | Technology |
| :--- | :--- | :--- |
| **Web Interface** | Responsive HTML5 task submission UI with live preview and theme toggle | `templates/index.html`, `public/static/style.css` |
| **Async Submission** | Validation, loading state, quick-date chips, and JSON `POST` via Fetch | `public/static/script.js` |
| **Backend Server** | Route handling, payload validation, and JSON API responses | `app.py` (Flask) |
| **Data Persistence** | Document storage in the `task_manager.submitted_tasks` collection | `db.py` (PyMongo) |
| **Configuration** | Environment-driven connection string with local default fallback | `.env` |

---

## Architecture

```mermaid
flowchart LR
    A["Browser Form<br/>(index.html)"] -->|"Submit Event"| B["Fetch Client<br/>(public/static/script.js)"]
    B -->|"POST /submit<br/>JSON Payload"| C["Flask API<br/>(app.py)"]
    C -->|"Validate Required Fields"| D{"All Fields<br/>Present?"}
    D -->|"No"| E["HTTP 400<br/>Validation Error"]
    D -->|"Yes"| F["PyMongo Client<br/>(db.py)"]
    F -->|"insert_one()"| G[("MongoDB<br/>task_manager.submitted_tasks")]
    C -->|"HTTP 200<br/>Success JSON"| B

    style A fill:#0284c7,stroke:#38bdf8,color:#ffffff,stroke-width:2px
    style B fill:#9333ea,stroke:#f472b6,color:#ffffff,stroke-width:2px
    style C fill:#0f766e,stroke:#2dd4bf,color:#ffffff,stroke-width:2px
    style D fill:#d97706,stroke:#fbbf24,color:#ffffff,stroke-width:2px
    style E fill:#dc2626,stroke:#f87171,color:#ffffff,stroke-width:2px
    style F fill:#4f46e5,stroke:#818cf8,color:#ffffff,stroke-width:2px
    style G fill:#16a34a,stroke:#4ade80,color:#ffffff,stroke-width:2px
```

---

## Project Structure

```text
flask-mongodb-task-portal/
├── assets/
│   └── banner.svg          # Vector header graphic for documentation
├── public/
│   └── static/
│       ├── favicon.svg     # Vector browser tab icon
│       ├── script.js       # Form validation, live preview, theme toggle, and Fetch API call
│       └── style.css       # Modern responsive layout, light/dark themes, and animations
├── templates/
│   └── index.html          # Task submission form UI
├── .env                    # MongoDB connection URI configuration
├── .gitignore              # Ignored cache and local Vercel metadata files
├── app.py                  # Flask application and route handlers
├── db.py                   # MongoDB client, database, and collection setup
├── requirements.txt        # Python package dependencies
└── README.md               # Project documentation
```

---

## Quick Start

### Prerequisites

![Python](https://img.shields.io/badge/Required-Python%203.10%2B-2563EB?style=flat-square)
![MongoDB](https://img.shields.io/badge/Required-MongoDB%20Server-16A34A?style=flat-square)
![pip](https://img.shields.io/badge/Required-pip-D97706?style=flat-square)

### 1. Install Dependencies

```bash
pip3 install -r requirements.txt
```

### 2. Configure MongoDB

> [!TIP]
> By default, [`db.py`](db.py) reads `MONGO_URI` from the environment and falls back to `mongodb://localhost:27017` when unset.

Inspect or update [`.env`](.env):

```env
MONGO_URI=mongodb://localhost:27017
```

Make sure a MongoDB instance is running on the configured host and port before submitting tasks.

### 3. Run the Application

```bash
python3 app.py
```

> [!IMPORTANT]
> Flask starts in debug mode by default on `http://127.0.0.1:5000`. Open that URL in your browser to access the Task Submission form.

---

## Vercel Deployment

![Production](https://img.shields.io/badge/Environment-Production-0F766E?style=flat-square)
![Framework Flask](https://img.shields.io/badge/Framework-Flask-0284C7?style=flat-square)

- **Live URL:** [https://flask-mongodb-task-portal.vercel.app](https://flask-mongodb-task-portal.vercel.app)
- **Static Assets:** Served from `public/static/` directly via Vercel's Edge CDN while remaining mapped to `/static/` locally in [`app.py`](app.py).
- **Production Database:** Configure `MONGO_URI` in **Vercel Project Settings -> Environment Variables** (e.g., a MongoDB Atlas connection string) so `POST /submit` persists tasks remotely.

---

## API Reference

### `GET /`

![Method GET](https://img.shields.io/badge/GET-%2F-0284C7?style=flat-square)
![Returns HTML](https://img.shields.io/badge/Response-text%2Fhtml-7C3AED?style=flat-square)

Renders the Task Submission page from [`templates/index.html`](templates/index.html).

---

### `POST /submit`

![Method POST](https://img.shields.io/badge/POST-%2Fsubmit-16A34A?style=flat-square)
![Content-Type JSON](https://img.shields.io/badge/Content--Type-application%2Fjson-D97706?style=flat-square)

Validates the incoming JSON payload and inserts the task document into MongoDB.

#### Request Body

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | Submitter full name |
| `email` | `string` | Yes | Submitter email address |
| `title` | `string` | Yes | Short task title |
| `description` | `string` | Yes | Detailed task description |
| `dueDate` | `string` | Yes | Target completion date (`YYYY-MM-DD`) |

```json
{
  "name": "Alex Rivera",
  "email": "alex@example.com",
  "title": "Prepare quarterly report",
  "description": "Compile metrics and summarize key milestones.",
  "dueDate": "2026-12-20"
}
```

#### Responses

| Status | Meaning | Response Body |
| :--- | :--- | :--- |
| ![200 OK](https://img.shields.io/badge/200-OK-16A34A?style=flat-square) | Task inserted into MongoDB | `{"message": "Task submitted successfully!"}` |
| ![400 Bad Request](https://img.shields.io/badge/400-Bad%20Request-DC2626?style=flat-square) | One or more required fields missing or empty | `{"message": "Please fill in all fields."}` |
| ![503 Service Unavailable](https://img.shields.io/badge/503-Service%20Unavailable-D97706?style=flat-square) | MongoDB server unreachable or misconfigured | `{"message": "Database unavailable. Check MONGO_URI configuration."}` |

---

## Database Schema

Data is stored in MongoDB using the configuration defined in [`db.py`](db.py):

| Setting | Value |
| :--- | :--- |
| **Database** | `task_manager` |
| **Collection** | `submitted_tasks` |
| **Default URI** | `mongodb://localhost:27017` |

> [!WARNING]
> Ensure the MongoDB server is reachable via `MONGO_URI`; otherwise `POST /submit` times out after 5 seconds and returns HTTP `503`.

---

<div align="center">

![Footer Divider](https://img.shields.io/badge/Built%20with-Flask%20%2B%20MongoDB-0F766E?style=for-the-badge)
![No Emojis](https://img.shields.io/badge/Documentation-Zero%20Emoji%20Edition-6D28D9?style=for-the-badge)

</div>
