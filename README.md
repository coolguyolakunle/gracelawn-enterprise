# Grace Lawn: split project

## 1. Backend (Render or Railway)
1. Push this folder to GitHub.
2. Create a Postgres database on the same host.
3. Create a web service from the repo with root directory `backend`.
   - Build: `pip install -r requirements.txt`
   - Start: `gunicorn gracelawn:app`
4. Set the variables listed in `backend/.env.example`. `DATABASE_URL` is your Postgres URL.
5. Open `https://YOUR-BACKEND-URL/admin/login`.

## 2. Frontend (Netlify)
1. Put your backend URL in `frontend/netlify.toml` and push.
2. Import the repo with base directory `frontend`. No build command. Publish directory `frontend`.
3. Set `FRONTEND_URL` on the backend to your Netlify address.

## Run locally
- Backend: `cd backend`, add a `.env`, `pip install -r requirements.txt`, `flask --app gracelawn run`
- Frontend: set the redirect in `netlify.toml` to `http://localhost:5000/api/:splat`,
  then `cd frontend` and `npx netlify-cli dev`. Change it back before pushing.
