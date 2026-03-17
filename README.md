# Twitch Project

This is a cleaned GitHub-ready version of the project.

- `backend/`: Spring Boot backend + MySQL + compiled frontend assets
- `frontend/`: React frontend source code

## Quick upload
You can upload this repo as-is after rotating the old Twitch client secret.

## Run backend
```bash
cd backend
docker compose up -d
export TWITCH_CLIENT_ID=your_client_id
export TWITCH_CLIENT_SECRET=your_new_client_secret
export DATABASE_URL=localhost
export DATABASE_PORT=3306
export DATABASE_USERNAME=root
export DATABASE_PASSWORD=secret
export DATABASE_INIT=always
./gradlew bootRun
```

## Run frontend dev server
```bash
cd frontend
npm install
npm start
```

The frontend proxies API requests to `http://localhost:8080`.
