# ShopNest 🛍️

A Full Stack E-Commerce Web Application built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js).

## 🌐 Live Demo

- **Frontend:** [https://shopnest-tau-ten.vercel.app/](https://shopnest-tau-ten.vercel.app/)
- **Backend API:** [https://shopnest-ud5m.onrender.com/](https://shopnest-ud5m.onrender.com/)
- **GitHub Repository:** [https://github.com/harjeetjaat0001/ShopNest-](https://github.com/harjeetjaat0001/ShopNest-)

## 📌 About the Project

ShopNest is a full-stack e-commerce web application that allows users to browse products, manage their shopping cart, register and log in securely, manage delivery addresses, and place orders.

It also includes an admin panel for managing products and monitoring store activity.

## ✨ Features

### User Features

- User registration and login
- Email OTP verification
- Forgot password and password reset
- Secure authentication using JWT
- Browse and search products
- Product categories
- Shopping cart management
- Address management
- Place Cash on Delivery orders
- Order management

### Admin Features

- Admin dashboard
- Product management (Create, Read, Update, Delete)
- Product image uploads
- Dashboard statistics
- Order-related functionality

### Additional Features

- REST API architecture
- MongoDB database integration
- Cloudinary image storage
- Protected routes and role-based authorization
- Responsive user interface

## 🛠️ Tech Stack

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- React Router
- Axios
- Vite

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Express Validator
- Nodemailer
- Cloudinary
- Stripe (payment integration)

### Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## 📂 Project Structure

```text
ShopNest/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/harjeetjaat0001/ShopNest-.git
cd ShopNest-
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

EMAIL_USER=your_email
EMAIL_PASS=your_email_app_password

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

FRONTEND_URL=http://localhost:5173

STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔐 Security

- Password hashing using bcryptjs
- JWT-based authentication
- Protected API routes
- Role-based admin authorization
- Input validation
- Environment variables for sensitive configuration

## 🚀 Deployment

- Frontend deployed on Vercel
- Backend deployed on Render
- MongoDB Atlas used for cloud database hosting

## 👨‍💻 Author

**Harjeet Singh**

GitHub: [https://github.com/harjeetjaat0001](https://github.com/harjeetjaat0001)

---
## What I Learned
- Building REST APIs with Node.js and Express
- Authentication with JWT and protected routes
- Connecting React frontend with backend using Axios
- Deploying frontend on Vercel and backend on Render

⭐ If you find this project useful, feel free to explore the repository.
