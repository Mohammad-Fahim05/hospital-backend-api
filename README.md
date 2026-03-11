# 🏥 Hospital Patient Management System – Backend API

A RESTful backend API for managing hospital patient records, built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

---

## 📁 Project Structure

```
hospital-backend/
│
├── config/
│   └── db.js                  # MongoDB connection setup
│
├── controllers/
│   └── patientController.js   # Business logic for all routes
│
├── models/
│   └── Patient.js             # Mongoose schema & model
│
├── routes/
│   └── patientRoutes.js       # Express route definitions
│
├── middleware/
│   └── errorMiddleware.js     # Global error & 404 handlers
│
├── .env                       # Environment variables (not committed)
├── .gitignore
├── server.js                  # App entry point
├── package.json
└── README.md
```

---

## ⚙️ Setup & Installation

### 1. Clone the repository
```bash
git clone <repo-url>
cd hospital-backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Edit the `.env` file:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```
> Replace `your_mongodb_connection_string` with your actual MongoDB URI.
> Example (MongoDB Atlas): `mongodb+srv://<user>:<pass>@cluster0.mongodb.net/hospitalDB`

### 4. Start the server
```bash
# Production
npm start

# Development (with auto-reload)
npm run dev
```

---

## 🌐 API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint                        | Description                     |
|--------|---------------------------------|---------------------------------|
| GET    | `/`                             | API health check & docs         |
| POST   | `/patients`                     | Register a new patient          |
| GET    | `/patients`                     | Get all patient records         |
| GET    | `/patients/:id`                 | Get a patient by MongoDB ID     |
| PUT    | `/patients/:id`                 | Update patient details          |
| DELETE | `/patients/:id`                 | Delete a patient record         |
| GET    | `/patients/search?name=xyz`     | Search by patient name          |
| GET    | `/patients/search?disease=xyz`  | Search by disease               |

---

## 📋 Patient Schema

| Field           | Type    | Required | Notes                                      |
|-----------------|---------|----------|--------------------------------------------|
| `patientId`     | String  | Auto     | Auto-generated (e.g., `PID-00001`)         |
| `fullName`      | String  | ✅       |                                            |
| `email`         | String  | ✅       | Must be unique, valid email format         |
| `phoneNumber`   | String  | ✅       |                                            |
| `age`           | Number  | ✅       | Must be 0–150                              |
| `gender`        | String  | ✅       | `Male` / `Female` / `Other`               |
| `disease`       | String  | ✅       |                                            |
| `doctorAssigned`| String  | ✅       |                                            |
| `admissionDate` | Date    | ❌       | Defaults to current date                  |
| `roomNumber`    | String  | ❌       |                                            |
| `patientType`   | String  | ❌       | `Inpatient` / `Outpatient` (default)      |
| `status`        | String  | ❌       | `Admitted` (default) / `Discharged` / etc.|

---

## 🧪 Sample API Requests

### Register Patient
```http
POST /patients
Content-Type: application/json

{
  "fullName": "Rahul Sharma",
  "email": "rahul.sharma@example.com",
  "phoneNumber": "9876543210",
  "age": 34,
  "gender": "Male",
  "disease": "Diabetes",
  "doctorAssigned": "Dr. Priya Mehta",
  "roomNumber": "101",
  "patientType": "Inpatient",
  "status": "Admitted"
}
```

### Search by Name
```http
GET /patients/search?name=Rahul
```

### Search by Disease
```http
GET /patients/search?disease=diabetes
```

---

## 📦 Dependencies

| Package    | Purpose                          |
|------------|----------------------------------|
| `express`  | Web framework                    |
| `mongoose` | MongoDB object modeling (ODM)    |
| `dotenv`   | Environment variable management  |
| `nodemon`  | Auto-restart in development      |

---

## 🔒 HTTP Status Codes Used

| Code | Meaning       |
|------|---------------|
| 200  | Success       |
| 201  | Created       |
| 400  | Bad Request   |
| 404  | Not Found     |
| 500  | Server Error  |

---

## 👨‍💻 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Config**: dotenv
