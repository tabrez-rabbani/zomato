# Zomato Frontend

Frontend React aur Vite par bana hai. Ye authenticated food reel feed, login/register forms, food partner profile aur food upload page provide karta hai.

## Setup

```powershell
cd Frontend
npm install
```

Development server start karein:

```powershell
npm run dev
```

Frontend address:

```text
http://localhost:5173
```

## Backend Connection

Frontend default backend URL `http://localhost:3000` use karta hai.

Different backend URL ke liye Frontend folder mein `.env` file banayein:

```env
VITE_API_URL=http://localhost:3000
```

Environment variable change karne ke baad development server restart karein.

## Commands

| Command | Use |
|---|---|
| `npm run dev` | Development server start |
| `npm run build` | Production build create |
| `npm run preview` | Production build locally preview |
| `npm run lint` | ESLint errors check |

## Folder Structure

```text
src/
|-- components/    Reel controls, comments aur share UI
|-- config/        Backend API URL configuration
|-- pages/         Home, auth aur food partner pages
|-- routes/        React Router configuration
`-- styles/        Page aur component styles
```

## Pages

| Route | Purpose |
|---|---|
| `/` | Food reels feed |
| `/create-food` | Naya food video create |
| `/food-partner/:id` | Food partner profile |
| `/user/register` | Normal user registration |
| `/user/login` | Normal user login |
| `/food-partner/register` | Food partner registration |
| `/food-partner/login` | Food partner login |

## API Usage

Frontend API requests mein `withCredentials: true` use karta hai, taaki backend ki `token` cookie automatically bheji ja sake.

Main endpoints:

- `GET /api/health`
- `GET /api/food`
- `POST /api/food`
- `POST /api/food/like`
- `POST /api/food/save`
- `GET /api/food-partner/:id`
- `/api/auth/user/*`
- `/api/auth/food-partner/*`

## Production Build

```powershell
npm run build
```

Build files `dist/` folder mein generate hoti hain. In files ko koi static hosting service par deploy kar sakte hain.

Deployment mein `VITE_API_URL` ko deployed backend ka URL set karein aur backend ke `FRONTEND_URL` mein frontend domain add karein.
