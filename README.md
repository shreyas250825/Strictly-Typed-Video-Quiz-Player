# 🎬 Strictly Typed Video Quiz Player

An interactive video player built with **React + TypeScript + Express + MongoDB**, where quizzes are displayed at key timestamps and user responses are logged in real-time to a cloud database.

Live Demo: [strictly-typed-video-quiz-player-zm.vercel.app](https://strictly-typed-video-quiz-player-zm.vercel.app)

---

## 🚀 Features

- ⏯️ Plays a sample video with interactive quizzes at 25%, 50%, and 75%
- 🧠 Pauses automatically to ask a quiz question
- ✅ Submits user answers and evaluates correctness
- 🌐 Logs answers to a backend API with timestamp & metadata
- 📊 MongoDB stores all quiz responses in a structured format
- 🔒 Strict TypeScript types used across frontend and backend

---

## 💻 Tech Stack

| Layer         | Tech Used                     |
|---------------|-------------------------------|
| Frontend      | React + TypeScript + Vite     |
| Backend       | Express + TypeScript          |
| Database      | MongoDB Atlas (Mongoose)      |
| Hosting       | Vercel (frontend), Render (backend) |

---

## 🧩 TypeScript Highlights

- **Strict Interfaces** for:
  - `QuizQuestion`
  - `QuizResponse`
- Reusable types across frontend and backend
- Type-safe API response handling
- Modular `api.ts` service with typed payloads

---

## 📂 Folder Structure

```
Strictly-Typed-Video-Quiz-Player/
├── client/      # React + TS (Vite)
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── services/
│   │   ├── types/
│   │   └── App.tsx
├── server/      # Express + TS backend
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── index.ts
└── README.md
```

---

## 🌐 Deployment Links

| Part       | URL                                                                 |
|------------|----------------------------------------------------------------------|
| **Frontend** | [https://strictly-typed-video-quiz-player-zm.vercel.app](https://strictly-typed-video-quiz-player-zm.vercel.app) |
| **Backend**  | [https://strictly-typed-video-quiz-player-1.onrender.com](https://strictly-typed-video-quiz-player-1.onrender.com) |
| **POST API** | `POST /api/quiz/response`                                          |

---

## 🛠️ How to Run Locally

1. **Clone the repo**
   ```bash
   git clone https://github.com/your-username/Strictly-Typed-Video-Quiz-Player.git
   ```

2. **Set up the backend**
   ```bash
   cd server
   npm install
   npm run dev
   ```

3. **Set up the frontend**
   ```bash
   cd ../client
   npm install
   npm run dev
   ```

4. **Create `.env` files**

- In `server/.env`:
  ```env
  MONGO_URI=your_mongo_atlas_uri
  PORT=5000
  ```

- In `client/.env`:
  ```env
  VITE_API_URL=http://localhost:5000
  ```

---

## 📦 Example API Payload

```json
POST /api/quiz/response
Content-Type: application/json

{
  "questionId": "q1",
  "selectedOption": "Paris",
  "isCorrect": true,
  "timestamp": 21.4
}
```

---

## 📌 Author

Made with ♥ by **Shreyas Salian**  
📧 [LinkedIn](https://www.linkedin.com/in/shreyas-salian)

---

## ✅ License

This project is licensed under the MIT License.
