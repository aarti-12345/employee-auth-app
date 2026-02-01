# Employee Auth App

A simple **Employee Login & Signup system** built using **Node.js, Express, MongoDB, Mongoose, and EJS**.  
This project demonstrates basic **authentication flow** with server-side rendering.

---

## 🚀 Features

- Employee Signup
- Employee Login
- Email & Password validation
- MongoDB database integration
- EJS templating engine
- Environment variables using dotenv

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Frontend:** EJS
- **Others:** body-parser, dotenv

---

## 📁 Project Structure

employee-auth-app/
│
├── index.js
├── models/
│ └── Employee.js
├── views/
│ ├── signup.ejs
│ ├── login.ejs
│ ├── valid.ejs
│ └── invalid.ejs
├── .env
├── .gitignore
├── package.json
└── README.md


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/employee-auth-app.git
cd employee-auth-app

2️⃣ Install dependencies
npm install

3️⃣ Create .env file in root directory
```env
MONGO_URL=mongodb://127.0.0.1:27017/db1
PORT=8080

4️⃣ Start MongoDB

Make sure MongoDB is running locally.

5️⃣ Run the application
node index.js

### 🌐 Routes
Route	        Method	        Description
/signup	        GET	            Signup page
/lpage	        POST	        Save employee data
/login	        GET	            Login page
/vpage	        POST	        Validate login

### 🔐 Notes
. Passwords are stored as plain text (for learning purposes only).
. In real-world applications, use bcrypt for password hashing.
. `.env` file is ignored using `.gitignore` for security.

## 📌 Future Improvements

- Password hashing using bcrypt
- Session or JWT based authentication
- Proper success and error handling
- Input validation
- UI styling with CSS

---

## 👨‍💻 Author

Built as a learning project to practice backend development and authentication concepts using Node.js, Express, and MongoDB.

