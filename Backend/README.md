# Zomato Backend

Backend Express.js aur MongoDB par based hai. Authentication ke liye JWT cookies, video storage ke liye ImageKit aur food records ke liye MongoDB models use kiye gaye hain.

## Setup

```powershell
cd Backend
npm install
```

Backend folder mein `.env` file banayein:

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

Server start karein:

```powershell
npm run dev
```

Normal start:

```powershell
npm start
```

Server address:

```text
http://localhost:3000
```

## Folder Structure

```text
src/
|-- config/         Database aur environment configuration
|-- controllers/    Request aur response logic
|-- middlewares/    JWT authentication
|-- models/         Mongoose schemas
|-- routes/         API routes
`-- services/       ImageKit upload service
server.js           Server entry point
```

## Authentication

JWT token `token` naam ki httpOnly cookie mein save hota hai.

- Normal user token 1 hour ke liye valid hota hai.
- Food partner token 1 day ke liye valid hota hai.
- Protected routes ko cookie ke saath request bhejna zaroori hai.
- Development mein cookie `sameSite: strict` aur production mein `sameSite: none` aur `secure: true` use hota hai.

## API Routes

### Health

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Server status check |

### User Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/user/register` | User register |
| POST | `/api/auth/user/login` | User login |
| GET | `/api/auth/user/logout` | User logout |

### Food Partner Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/food-partner/register` | Food partner register |
| POST | `/api/auth/food-partner/login` | Food partner login |
| GET | `/api/auth/food-partner/logout` | Food partner logout |

### Food

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/api/food` | Food partner | Video upload aur food create |
| GET | `/api/food` | User | Saare food items fetch |
| POST | `/api/food/like` | User | Food like ya unlike |
| POST | `/api/food/save` | User | Food save ya unsave |

Food create API mein `multipart/form-data` bhejna hota hai:

- `video` - Video file
- `name` - Food name
- `description` - Food description

Example request body:

```text
video: burger.mp4
name: Burger
description: Cheese burger
```

### Food Partner

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/food-partner/:id` | Food partner aur uske food items fetch |

## CORS

Allowed origins mein default `http://localhost:5173` aur `.env` ki `FRONTEND_URL` values include hain. Multiple origins ke liye comma-separated values use kar sakte hain:

```env
FRONTEND_URL=https://frontend-one.example.com,https://frontend-two.example.com
```

## Main Models

- `user` - Normal users
- `foodpartner` - Restaurants ya food sellers
- `food` - Food name, video, description aur like count
- `like` - User aur liked food relation
- `save` - User aur saved food relation
