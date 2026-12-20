# Prepwise — Interview Preparation

A responsive React application for organizing interview topics, questions, answers, and study notes. Built with React 18, Vite, React Router, Axios, and Tailwind CSS.

## Requirements

- Node.js 18 or newer
- npm
- Interview Preparation backend available at `http://localhost:8080`

## Setup

For a new project, the equivalent scaffold and dependency commands are:

```bash
npm create vite@latest prepwise -- --template react
cd prepwise
npm install
npm install axios react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

For this checkout, install and start the application with:

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, or preview it with `npm run preview`.

## Configuration

The API base URL defaults to `http://localhost:8080`. To override it, create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8080
```

The backend must allow the frontend origin through CORS and redirect successful Google OAuth sign-ins to this app with a `token`, `jwt`, or `access_token` query parameter (or hash parameter). The app stores the JWT in `localStorage` and Axios sends it as a Bearer token.

## Routes

- `/` — Google sign-in
- `/dashboard` — interview topics
- `/topics/:topicId/questions` — paginated practice questions
- `/topics/:topicId/questions/new` — create a question and answer
- `/topics/:topicId/notes` — view topic notes
- `/topics/:topicId/notes/edit` — create or update topic notes
=======

# Interview Preparation Platform
A full-stack platform for organizing interview topics, questions, answers, and study notes.
## Backend Architecture
- Built with Java 17, Spring Boot, and Spring Cloud Gateway.
- API Gateway provides a single entry point for frontend and service requests.
- Gateway routes user APIs to the User Service.
- Gateway routes topic, question, and note APIs to the Content Service.
- Bookmark Service is separated into its own microservice.
- PostgreSQL stores user and interview-preparation data.
- Spring Security protects backend APIs.
- Google OAuth2 provides user authentication.
- The gateway issues a JWT after successful authentication.
- Protected API requests use the `Authorization: Bearer <token>` header.
## Frontend
- Built with React 18, Vite, and functional components.
- React Router provides protected dashboard, question, and notes routes.
- Axios attaches the stored JWT to API requests.
- Tailwind CSS provides a responsive, modern interface.
- Dashboard displays available interview topics.
- Each topic links to its questions and study notes.
- Users can browse questions, review answers, and add questions.
- Users can view and update notes for each topic.
- Loading indicators, form validation, and API error messages improve usability.
