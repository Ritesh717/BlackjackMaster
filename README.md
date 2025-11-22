# Blackjack Master

A sophisticated Blackjack training application with a focus on strategy and card counting.

## Project Structure

This is a monorepo containing:

*   **`frontend`**: React/Vite application with Tailwind CSS.
*   **`backend`**: Firebase Cloud Functions and Firestore triggers.
*   **`shared`**: Shared TypeScript logic (Game Engine, Types) used by both frontend and backend.

## Prerequisites

*   Node.js (v18+)
*   npm
*   Firebase CLI (`npm install -g firebase-tools`)

## Setup

1.  **Install Dependencies**:
    ```bash
    # Root (if using workspaces, otherwise install in each folder)
    cd shared && npm install
    cd ../backend && npm install
    cd ../frontend && npm install
    ```

2.  **Build Shared Package**:
    ```bash
    cd shared
    npm run build
    ```

3.  **Environment Setup**:
    *   Create `.env` in `frontend` (see `.env.example`).
    *   Configure Firebase project in `backend/.firebaserc`.

## Development

### Frontend
```bash
cd frontend
npm run dev
```

### Backend (Emulators)
```bash
cd backend
npm run serve
```

## Testing

*   **Unit Tests (Shared)**: `cd shared && npm test`
*   **E2E Tests (Frontend)**: `cd frontend && npx playwright test`

## Deployment

### Frontend
```bash
cd frontend
npm run build
# Deploy to your hosting provider (e.g., Firebase Hosting, Vercel)
```

### Backend
```bash
cd backend
npm run deploy
```
