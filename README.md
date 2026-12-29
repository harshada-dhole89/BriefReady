# BriefReady

### Turn vague project requests into clear, actionable briefs.

**BriefReady** is an AI-powered project brief review platform that helps freelancers, developers and small teams understand client requirements before starting a project.

It analyzes a client's request and separates confirmed requirements from unclear statements and missing information. It also generates client clarification questions, an editable project brief and a deliverables checklist.

---

## 🚀 Live Demo

**[OPEN BRIEFREADY – LIVE APPLICATION](https://briefready-deploy.pages.dev/)**

Try the deployed application directly. No local installation is required to explore the project.

| Resource | Link |
|---|---|
| 🌐 Live Application | [Open BriefReady](https://briefready-deploy.pages.dev/) |
| 💻 GitHub Repository | [View Source Code](https://github.com/kadambarininawe/BriefReady-deploy) |
| ⚙️ Backend Health Check | [Check API Status](https://briefready-backend-my.onrender.com/health) |

---

## 🎯 Problem Statement

Client requests often arrive through emails or messages with vague descriptions such as:

> "Build a modern website quickly."

Such requests may leave important details unanswered:
- Which pages and features are required?
- Who will provide the content?
- What is the expected deadline?
- What does completion actually mean?

Starting development without clarifying these details can lead to misunderstandings, scope changes and wasted effort.

**BriefReady addresses this problem by turning an incomplete project request into a structured starting point without inventing missing requirements.**

## ✨ Key Features

- **Request Analysis:** Paste a project request of up to 4,000 characters.
- **Requirement Classification:** Identify confirmed, unclear and missing details.
- **Source Evidence:** Display relevant quotes from the original request.
- **Client Clarification Questions:** Generate questions to resolve uncertainties.
- **Editable Project Brief:** Create a structured draft using confirmed information only.
- **Deliverables Checklist:** Organize project requirements into actionable items.
- **Brief Editing:** Review and edit generated content.
- **Export Options:** Copy the brief or download it in Markdown or JSON format.
- **Fallback Analysis:** Use rule-based analysis when Gemini is unavailable.
- **Local Persistence:** Save briefs and edits in the browser using localStorage.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | Angular (Standalone Components) |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| AI Integration | Google Gemini |
| AI SDK | `@google/genai` |
| Validation | Zod and custom quote validation |
| Data Storage | Browser localStorage |
| Version Control | Git and GitHub |
| Frontend Deployment | Cloudflare Pages |
| Backend Deployment | Render |

## 🏗️ Architecture

```text
             USER
               |
               v
       Angular Frontend
               |
               v
       Express REST API
        POST /api/analyse
               |
               v
       Input Validation
               |
               v
        Gemini Analysis
               |
               v
         Quote Validator
               |
               v
      Structured JSON Response
               |
               v
        Angular Results UI
               |
       -------------------
       |        |        |
       v        v        v
     Brief   Questions  Checklist
       |
       v
   Browser localStorage
```

### AI and Fallback Mechanism

BriefReady uses Google Gemini for AI-powered request analysis.

If Gemini is unavailable or produces invalid output after retries, the application automatically switches to rule-based analysis.

Both analysis paths use the quote validator to ensure that the generated brief and checklist are grounded in the original request.

## ☁️ Deployment

The application is deployed using separate frontend and backend services.

- **Frontend:** Hosted on Cloudflare Pages.
- **Backend:** Hosted on Render.
- **API Communication:** The Angular application communicates with the Express backend through REST endpoints.
- **CORS:** Configured to allow the production frontend origin.

### Production Links

- Frontend: https://briefready-deploy.pages.dev/
- Backend: https://briefready-backend-my.onrender.com
- Health endpoint: https://briefready-backend-my.onrender.com/health

## 👥 Team Contributions

| Team Member | Responsibility |
|---|---|
| Kadambari Ninawe | Frontend Development |
| Harshada Dhole | Backend Development |
| Harshita | Database / Data Management |
| Tanushree | AI Integration and Deployment |

*The current implementation does not use a database; brief persistence is handled through browser localStorage.*

## 💻 Run Locally

### Requirements

- Node.js 22.12 or newer
- npm
- Gemini API key (optional for rule-based fallback)

### 1. Clone the repository

```bash
git clone https://github.com/kadambarininawe/BriefReady-deploy.git
cd BriefReady-deploy
```

### 2. Configure the backend

```powershell
cd server
npm install
Copy-Item .env.example .env
```

Configure `server/.env`:

```dotenv
PORT=3000
FRONTEND_URL=http://localhost:4200
GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=your-gemini-model-id
```

Keep your API key private. Never commit `.env` to GitHub.

Start the backend:

```bash
npm start
```

Backend runs at `http://localhost:3000`.

### 3. Configure the frontend

Open another terminal:

```bash
cd client
npm install
npm start
```

Open:

`http://localhost:4200`

The frontend communicates with the backend at `http://localhost:3000` during local development.

### 4. Run tests

Backend:

```bash
cd server
npm test
```

Frontend:

```bash
cd client
npm test -- --watch=false
npm run build
```

## 🔒 Privacy and Security

- Submitted project request text is not logged or persisted by the backend.
- The application does not use a database.
- When Gemini is enabled, request text is sent to Google's Gemini API for analysis.
- Saved briefs and edits are stored in browser localStorage on the user's device.
- API requests are validated and rate-limited.
- CORS restricts requests to the configured frontend origin.
- API keys and sensitive configuration must be kept in environment variables.

## ⚠️ Current Limitations

- Saved briefs are stored locally in the browser and are not synchronized across devices.
- There is no user authentication or cloud-based project storage.
- AI analysis depends on Gemini availability and API configuration.
- Rule-based fallback analysis provides more limited analysis than Gemini.

## 🤖 AI Disclosure

BriefReady uses Google Gemini through the `@google/genai` SDK for AI-powered project request analysis.

An AI coding assistant was also used to help develop parts of the codebase. The team is responsible for reviewing and testing the implementation.

---

## 🌱 Future Scope

- User authentication and individual workspaces.
- Cloud-based brief storage and synchronization.
- Enhanced requirement analysis and validation.
- Collaboration and project review workflows.
- Improved export and reporting capabilities.

---

## ❤️ Built for Better Project Clarity

BriefReady helps teams ask the right questions before writing the first line of code.

**Understand the request. Clarify the scope. Build with confidence.**