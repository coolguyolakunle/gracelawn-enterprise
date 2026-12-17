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
1. In `backend/.env`, set `FLASK_ENV=development` and
   `LOCAL_FRONTEND_URL=http://localhost:8888`.
2. Start Flask from `backend`: `pip install -r requirements.txt`, then `python gracelawn.py`.
   The API and admin panel use the same local database, and development gallery uploads are saved under the ignored `backend/app/static/uploads` directory.
3. From the repository root, run `npx netlify-cli dev` and open the local URL it prints.
   Local frontend requests go to Flask on port 5000. Deployed pages use Netlify's `/api` proxy.
4. On Render, set `FRONTEND_URL` to the deployed Netlify URL and leave `FLASK_ENV` unset.
