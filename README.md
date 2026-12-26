# Zomato Food Reels

Ye full-stack project ek food reels application hai. User food videos dekh sakta hai, login/register kar sakta hai, food partner ke products browse kar sakta hai aur food videos par like/save actions use kar sakta hai.

## Project Structure

```text
zomato/
|-- Backend/
|   |-- src/
|   |   |-- config/
|   |   |-- controllers/
|   |   |-- middlewares/
|   |   |-- models/
|   |   |-- routes/
|   |   `-- services/
|   `-- server.js
`-- Frontend/
    `-- src/
```

## Tech Stack

Backend:

- Node.js
- Express.js
- MongoDB aur Mongoose
- JWT authentication
- bcrypt password hashing
- Multer video uploads
- ImageKit storage

Frontend:

- React
- Vite
- React Router
- Axios

## Requirements

- Node.js 18 ya usse newer
- MongoDB database
- ImageKit account

## Quick Start

### 1. Backend setup

```powershell
cd Backend
npm install
```

Backend folder ke andar `.env` file banayein:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Backend run karein:

```powershell
npm run dev
```

Backend health check:

```text
http://localhost:3000/api/health
```

### 2. Frontend setup

Naya terminal open karein:

```powershell
cd Frontend
npm install
npm run dev
```

Frontend open karein:

```text
http://localhost:5173
```

Frontend ka backend URL default `http://localhost:3000` hai. Production ya different backend URL ke liye Frontend folder mein `.env` file mein add karein:

```env
VITE_API_URL=http://localhost:3000
```

## Main Features

- Normal user registration aur login
- Food partner registration aur login
- Food video create karna
- Food reel feed dikhana
- Food partner profile aur uske food items dikhana
- Like aur unlike food
- Save aur unsave food
- JWT cookie authentication

## Pages

- `/` - Food reels home page
- `/create-food` - Naya food video add karna
- `/food-partner/:id` - Food partner profile
- `/user/register` - User registration
- `/user/login` - User login
- `/food-partner/register` - Food partner registration
- `/food-partner/login` - Food partner login

## Documentation

- [Backend README](./Backend/README.md)
- [Frontend README](./Frontend/README.md)
