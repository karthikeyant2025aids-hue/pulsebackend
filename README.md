# PulseWorks API

Backend API for PulseWorks AI, built with Express, MongoDB, and Socket.IO.

## Run locally

```bash
npm install
copy .env.example .env
npm run dev
```

Set `MONGODB_URI`, `JWT_SECRET` (at least 32 characters), and `CLIENT_ORIGIN` in `.env`. Add Cloudinary and Gemini credentials to enable those features.

## Deploy to Render

Create a Render Blueprint from this repository using `render.yaml`. Set `MONGODB_URI` to the MongoDB Atlas connection string and `CLIENT_ORIGIN` to the deployed frontend URL. Render generates `JWT_SECRET`; set optional Cloudinary and Gemini values only if needed.

Health check: `/api/health`.
