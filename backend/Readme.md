# 🍔 Online Food Ordering App (MERN Stack)

A full-stack web application where users can register, browse a food menu, add items to a cart, place orders, and view their order history. Built using MongoDB, Express, React, and Node.js.

## 🚀 Features
- **User Authentication:** Secure Register & Login using JWT (JSON Web Tokens).

- **Menu Browsing:** View dynamic list of food items with prices and categories.

- **Cart Management:** Add items to cart, view total price, and clear cart on order.

- **Order System:** Place orders which are saved to the database.

- **Order History:** Users can view their past orders.

- **Responsive Design:** Basic styling that works on desktop and mobile.

## 🛠️ Tech Stack
- **Frontend:** React.js, React Router, Axios, Context API (State Management).
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB (Local or Atlas Cloud).
- **Security:** bcryptjs (Password Hashing), jsonwebtoken (Auth).

---

## 📂 Project Structure
```text
/root
├── backend/            # Server-side code (Node/Express)
│   ├── models/         # Database Schemas (User, Item, Order)
│   ├── server.js       # Main entry point and API routes
│   └── .env            # Environment variables (DB Connection)
└── client/             # Client-side code (React)
    ├── src/
    │   ├── components/ # Reusable UI (Navbar)
    │   ├── context/    # Global State (Auth, Cart)
    │   └── pages/      # Views (Home, Login, Cart, Orders)

⚙️ Installation & Setup

Prerequisites
Node.js installed on your machine.
MongoDB installed locally OR a MongoDB Atlas account.

1. Backend Setup
Open a terminal in the root directory:
code
Bash
cd backend
npm install
Create a .env file in the backend folder:
code
Env
MONGO_URI=mongodb://localhost:27017/food_delivery
JWT_SECRET=mysecretkey123
Note: If using MongoDB Atlas, replace the URI with your cloud connection string.
Start the Server:
code
Bash
node server.js
Server should run on port 5000.

2. Database Seeding (First Time Only)
To populate the database with food items, keep the server running and open a new terminal:
Windows (PowerShell):
code
Powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:5000/api/items/seed"
Mac/Linux (Bash):
code
Bash
curl -X POST http://localhost:5000/api/items/seed

3. Frontend Setup
Open a new terminal (or split the window):
code
Bash
cd client
npm install
npm start
The app will open automatically at http://localhost:3000.

📝 Usage Guide

Register: Click "Register" in the navbar to create an account.
Login: Use your credentials to log in.
Browse: Go to the Home page to see the menu.
Shop: Click "Add to Cart" on items you like.
Checkout: Go to the "Cart" page and click "Place Order".
Track: Click "My Orders" to see your purchase history.

🐛 Troubleshooting

MongoDB Connection Error:
Ensure MongoDB Service is running (services.msc on Windows).
If using Atlas, ensure your IP is whitelisted in Network Access (Set to 0.0.0.0/0).
"Token is not valid" Error:
Your session expired. Logout and Login again.