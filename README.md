# 🛡️ Admin Panel — Cookie Based Authentication

A secure and responsive Admin Panel built with **Node.js**, **Express**, and **MongoDB**, 
featuring cookie-based authentication and full admin user management.

---

## 🚀 Features

- 🔐 Cookie-based Login / Logout
- 🔑 Password hashing with **Bcrypt**
- 📋 Full **CRUD** — Add, View, Edit, Delete Admins
- 🖼️ Avatar/Image upload with **Multer**
- 🛡️ Protected routes via Auth Middleware
- 🎨 Responsive UI with **Purple Admin** template
- ⚡ Server-side rendering with **EJS**

---

## 🛠️ Tech Stack

| Layer        | Technology                  |
|--------------|-----------------------------|
| Runtime      | Node.js                     |
| Framework    | Express.js                  |
| Database     | MongoDB + Mongoose          |
| Auth         | Cookie-Parser + Bcrypt      |
| File Upload  | Multer                      |
| View Engine  | EJS                         |
| Styling      | CSS / SCSS                  |

---

## 📁 Project Structure

AdminPanelCookie/
│
├── config/           # MongoDB connection
├── controllers/      # Business logic (auth + admin CRUD)
├── middleware/       # Cookie authentication middleware
├── models/           # Mongoose Admin schema + Multer config
├── public/           # Static files (CSS, JS, images, avatars)
├── routes/           # Express route definitions
├── views/            # EJS templates (login, register, dashboard)
└── app.js            # Application entry point

---

## ⚙️ Getting Started

### Prerequisites
- Node.js installed
- MongoDB running locally

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/devanshimarvania/AdminPanelCookie.git

# 2. Navigate into the project
cd AdminPanelCookie

# 3. Install dependencies
npm install

# 4. Start the server
node app.js
```

### 🌐 Visit the app

http://localhost:9000

---

## 📸 Pages

| Page         | Route           |
|--------------|-----------------|
| Login        | `/login`        |
| Register     | `/register`     |
| Dashboard    | `/`             |
| Add Admin    | `/addAdmin`     |
| View Admins  | `/viewAdmin`    |
| Edit Admin   | `/editAdmin/:id`|
| Delete Admin | `/deleteAdmin/:id` |

---

## 👩‍💻 Author

**Devanshi Marvania**  
[GitHub](https://github.com/devanshimarvania)

---

⭐ Star this repo if you found it helpful!

<img width="1920" height="1080" alt="Screenshot 2026-05-11 151902" src="https://github.com/user-attachments/assets/3d311288-2a9c-43d1-8f23-35981928b04d" />
<img width="1920" height="1080" alt="Screenshot 2026-05-11 151919" src="https://github.com/user-attachments/assets/6554859a-0ff6-4123-b953-bf5156358e17" />
<img width="1920" height="1080" alt="Screenshot 2026-05-11 151947" src="https://github.com/user-attachments/assets/7767b815-7be8-4ba0-87ba-02cbdc0bd7f0" />
<img width="1920" height="1080" alt="Screenshot 2026-05-11 152001" src="https://github.com/user-attachments/assets/1d0cc7a7-02c6-4e57-ba28-dea8b8af3063" />
<img width="1920" height="1080" alt="Screenshot 2026-05-11 152012" src="https://github.com/user-attachments/assets/c0e55bb1-2fe7-40de-856b-09a6c0c43583" />
<img width="1920" height="1080" alt="Screenshot 2026-05-11 152029" src="https://github.com/user-attachments/assets/bc719827-15b4-4a09-9a44-3cb48c0dd2be" />
<img width="1920" height="1080" alt="Screenshot 2026-05-11 152042" src="https://github.com/user-attachments/assets/0414081c-e880-4164-90ac-141cbf56460f" />
<img width="1920" height="1080" alt="Screenshot 2026-05-11 152101" src="https://github.com/user-attachments/assets/035ac962-5e1e-4c45-922a-1b16fce7d8db" />
<img width="1920" height="1080" alt="Screenshot 2026-05-11 152133" src="https://github.com/user-attachments/assets/fb28ceb4-99cb-4afb-b2e3-368b74a07d79" />
<img width="1920" height="1080" alt="Screenshot 2026-05-11 152240" src="https://github.com/user-attachments/assets/97fa2419-c958-4717-833e-34df07f5b9ca" />
