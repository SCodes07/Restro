# Resto

Resto is a restaurant web-based ordering and service task allocation system.

## Development folders

- `frontend/`: React application created with Vite.
- `backend/`: Express REST API.
- `projectinfo.md`: Full project requirements and development stages.

## Stage 1 setup

Use Node.js 24 or a supported LTS release.

```bash
cd /Users/sapanachaudhary/Desktop/Restro
nvm use
npm --prefix frontend install
npm --prefix backend install
cp backend/.env.example backend/.env
```

## Run the application

Start the backend:

```bash
npm run backend
```

Start the frontend in a second terminal:

```bash
npm run frontend
```

Open `http://localhost:5173`. The page should report that the Resto backend is running.
