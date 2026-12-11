# Ayush Jain | Personal Portfolio

A full-stack personal website showcasing my background, technical skills, and projects as a Computer Science student at the University of Maryland. Built with a React frontend and a Python/FastAPI backend. The site is designed with homage to my hometown, Seattle, with an integrated contact form.

[Visit Website](https://ayushjainpersonalportfolio.netlify.app/) · [LinkedIn](https://linkedin.com/in/ayushj8) · [GitHub](https://github.com/ayushj15234)

## Features

- **Project showcase:** Cards for [Viewpoint](https://github.com/ayushj15234/Viewpoint) and [UMD Simulator](https://github.com/Inika-T/UMDSimulator), with support for technology tags, external links, and expandable details.
- **Contact form:** Visitor messages are sent through Resend, with Pydantic validation, a hidden honeypot field, and IP-based rate limiting.
- **Interactive navigation:** Scroll-aware section highlighting, animated section reveals, and a collapsible navigation menu.
- **Accessible interactions:** Skip navigation, descriptive labels, and form error messages with sending, success and error states.

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, JavaScript, HTML, CSS |
| Backend | Python, FastAPI, Pydantic |
| Email | Resend |
| Hosting | Netlify (frontend), Render (backend) |
| Development | Vite, ESLint, uv |
| Backend testing | pytest, FastAPI TestClient, unittest.mock |

## How It Works

The repository has two apps: the React site in `frontend/` and the FastAPI API in `backend/`. The site loads its skills and projects from the API, falling back to built-in copies if the API is unreachable, so it never renders empty. The contact form posts to the API, which validates the message with Pydantic, emails it through Resend and keeps a copy in memory. The Resend API key stays on the server.

The API keeps its data (skills, projects and received messages) in in-memory Python lists in `backend/main.py`; there is no database, so received messages are lost when the server restarts.

## Run Locally

### Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 8), plus npm
- [uv](https://docs.astral.sh/uv/), which installs the right Python version for you
- A Resend API key for contact form email delivery

### 1. Clone the repository

```bash
git clone https://github.com/ayushj15234/PersonalPortfolio.git
cd PersonalPortfolio
```

### 2. Start the backend

Create `backend/.env` using `backend/.env.example` as a starting point:

```dotenv
RESEND_API_KEY=your_resend_api_key
CONTACT_TO=your_email@example.com
CONTACT_FROM=Portfolio <onboarding@resend.dev>
ALLOWED_ORIGINS=http://localhost:5173
```

Use a sender and recipient permitted by your Resend account. For production email delivery, configure an appropriate verified sender. Never commit `.env` or API keys.

Start the API from the `backend` directory (uv installs dependencies on first run):

```bash
cd backend
uv run fastapi dev
```

The backend runs at `http://127.0.0.1:8000`. Interactive API documentation is available at `http://127.0.0.1:8000/docs`.

### 3. Start the frontend

Open a second terminal in the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite, typically `http://localhost:5173`.

The frontend defaults to `http://127.0.0.1:8000` for API requests. To use a different backend, create `frontend/.env.local`:

```dotenv
VITE_API_URL=http://127.0.0.1:8000
```

Restart Vite after changing environment variables. Without the backend, the site shows its built-in skills and projects and the contact form reports that it can't reach the server. Without a configured Resend key, the contact endpoint returns a service-unavailable response.

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check API availability |
| GET | `/api/skills` | Retrieve technical skills by category |
| GET | `/api/projects?category=` | Retrieve projects, optionally filtered by category |
| GET | `/api/projects/{project_id}` | Retrieve one project; `404` if the id doesn't exist |
| POST | `/api/contact` | Validate a contact submission, email it and save it; `201` with the message id |

Invalid input returns `422` with the failing fields. The contact endpoint also returns `429` when rate limited, `503` without a Resend key, and `502` if the email can't be sent.

Example contact request body:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "message": "Hi Ayush, I would like to connect about a project.",
  "website": ""
}
```

The `website` field is a honeypot and should remain empty for legitimate submissions. Contact requests are limited to five attempts per IP address per hour. Rate-limit state is stored in process memory and resets when the server restarts.

## Development Commands

From `frontend`:

```bash
npm run dev      # Start the frontend development server
npm run build    # Build the frontend for production
npm run preview  # Preview the frontend production build locally
npm run lint     # Run ESLint
```

### Backend tests

From `backend`:

```bash
uv run pytest -q
```

The test suite covers skills and project responses, project lookup and filtering, invalid contact input, mocked email delivery, honeypot handling, rate limiting, and missing email configuration. Email delivery is mocked rather than sent through Resend during tests.

## Customization

- **Skills:** Update `SKILLS` in `backend/main.py`, and the fallback copy `fallbackSkills` in `frontend/src/App.jsx`.
- **Projects:** Update `PROJECTS` in `backend/main.py`, and the fallback copy in `frontend/src/data/projects.js`.
- **Profile and navigation:** Edit `frontend/src/App.jsx`.
- **Styling:** Update `frontend/src/App.css` and `frontend/src/index.css`.
- **Project icons:** Add an SVG path to `projectIcons` in `frontend/src/components/Projects.jsx`, then set the project's `icon` to its name. `mountain` and `campus` are available now.
- **Project images:** Place images in `frontend/public/projects/` and reference them using paths such as `/projects/my-project.png`. The API's `Project` model has no `image` field yet, so add one in `backend/main.py` first; otherwise the image disappears once the API responds.

Project entries support `id`, `title`, `description`, `tags`, `icon`, `liveUrl`, `githubUrl`, and `details`. Backend entries can also set `category`, which the API uses for filtering and the site does not display.

## Deployment Configuration

The frontend and backend deploy separately, and both redeploy when `main` is updated. The frontend deploys to Netlify using `netlify.toml`, which builds from `frontend/`; the backend runs on Render. Set `VITE_API_URL` to the deployed backend URL before building the frontend, and add the deployed frontend origin to the backend's comma-separated `ALLOWED_ORIGINS` setting.

Keep `RESEND_API_KEY`, `CONTACT_TO`, and `CONTACT_FROM` in the backend environment. The current in-memory rate limiter is intended for a single server process; a multi-instance deployment needs shared rate-limit storage.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
