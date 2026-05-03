# AI Website Generator - MERN Stack

Ek powerful AI-based Website Generator jisme user simple prompt dekar website generate kar sakta hai. User generated website ko dobara prompt dekar edit/update bhi kar sakta hai. Is project me OpenRouter API ke through DeepSeek model ka use hua hai.

---

## Features

- User Signup / Login with Firebase Authentication
- Prompt Based AI Website Generation
- Existing Website ko Re-Prompt se Update karo
- Live Website Preview
- Generated Source Code View
- Public Shareable Link Generate hoti hai
- Link Copy karke Website Open kar sakte ho
- Secure JWT Authentication
- Stripe Payment Integration
- Fast Responsive UI
- Full MERN Stack Project

---

## Tech Stack

### Frontend
- React.js
- Redux Toolkit
- Vite
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### Authentication
- Firebase Auth
- JWT Token

### AI Integration
- OpenRouter API
- DeepSeek / deepseek-chat

### Payment Gateway
- Stripe

---

## Project Structure

```bash
ai-website-generator/
│── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
│── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── package.json
│   ├── server.js
│   └── .env
│
└── README.md






## Create .env File inside server folder on the root

PORT=8000
MONGODB_URL=your_mongodb_url
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
FRONTEND_URL=http://localhost:5173
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret




## API Keys Setup
OpenRouter API

Get API Key from:

https://openrouter.ai/keys

## Firebase

Create Project:

https://console.firebase.google.com/

## Stripe

Create Account:

https://dashboard.stripe.com/



## install node_module
cd client
npm install

## install node_module
cd ../server
npm install