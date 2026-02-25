Collecting workspace information# ChinguTalks ✨

> AI-powered personalized recommendations for movies and books — discover your next favorite story.

## 🎯 Overview

**ChinguTalks** is a full-stack web application that uses hybrid AI (content-based + collaborative filtering) to deliver personalized movie and book recommendations. Users can explore trending content, rate items, track their viewing history, and receive intelligent suggestions based on their mood and genre preferences.

---

## 🏗️ Architecture

### Tech Stack

**Frontend**
- ⚛️ React 18 with Vite
- 🎨 Tailwind CSS + Custom Glass-morphism UI
- 📊 Recharts for analytics visualization
- 🔐 Client-side auth context with JWT tokens
- 🛣️ React Router v6 for navigation

**Backend**
- 🟢 Node.js + Express
- 🗄️ MongoDB with Mongoose ODM
- 🔑 JWT-based authentication with bcrypt
- 📡 RESTful API with CORS support
- 🎬 TMDB & Google Books API integration

---

## 📁 Project Structure

```
ChinguTalks/
├── Frontend/                          # React client application
│   ├── src/
│   │   ├── pages/                    # Route components
│   │   │   ├── HomePage.jsx
│   │   │   ├── MovieDetailPage.jsx
│   │   │   ├── BookDetailPage.jsx
│   │   │   ├── RecommendationsPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   └── [LoginPage, RegisterPage, MoviesPage, BooksPage].jsx
│   │   ├── components/               # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── MediaCard.jsx         # Movies & books card
│   │   │   ├── SearchBar.jsx
│   │   │   ├── SectionTitle.jsx
│   │   │   └── LoadingShimmer.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx       # User auth state management
│   │   ├── services/
│   │   │   └── api.js                # Axios API client
│   │   ├── utils/
│   │   │   └── helpers.js            # Utility functions & constants
│   │   ├── App.jsx                   # Main router
│   │   ├── main.jsx                  # React entry point
│   │   └── index.css                 # Global styles + animations
│   ├── vite.config.js                # Vite config with API proxy
│   ├── tailwind.config.js
│   └── package.json
│
├── Backend/
│   └── server/
│       ├── controllers/              # Business logic
│       │   ├── auth.controller.js
│       │   ├── movie.controller.js
│       │   ├── book.controller.js
│       │   ├── interaction.controller.js
│       │   ├── recommendation.controller.js
│       │   └── user.controller.js
│       ├── routes/                   # API endpoints
│       ├── models/                   # Mongoose schemas
│       ├── middleware/               # Auth, validation
│       ├── config/
│       │   └── ds.js                 # Database connection
│       ├── server.js                 # Express app entry
│       ├── .env                      # Environment variables
│       └── package.json
│
├── .gitignore
└── ReadMe.md
```

---

## ✨ Key Features

### 🎭 For Users
- **Smart Recommendations** — Hybrid AI engine combining content-based & collaborative filtering
- **Mood-Based Discovery** — Pick a mood (Happy, Thrilled, Romantic, etc.) to get instant suggestions
- **Personalized Profiles** — Set preferred genres and watch preferences
- **Interactive Ratings** — Rate movies/books with ⭐ stars
- **Like & Watchlist** — Save favorites for later
- **Activity Dashboard** — Track viewing history, engagement metrics, and analytics charts
- **Search & Filter** — Browse by genre, trending, or custom search

### 🎨 Design & UX
- **Glass-morphism UI** — Frosted glass cards with gradient text
- **Dark Theme** — Premium dark background with animated particle effects
- **Responsive Design** — Mobile-first approach with Tailwind CSS
- **Animation Polish** — Smooth transitions, floating particles, gradient shifts
- **Loading States** — Shimmer skeletons during data fetch

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

### Installation

**1. Clone & install dependencies**

```bash
# Backend
cd Backend/server
npm install

# Frontend
cd Frontend
npm install
```

**2. Configure environment**

Update .env:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
TMDB_API_KEY=your_tmdb_api_key
GOOGLE_BOOKS_API_KEY=your_google_books_key
```

**3. Start the application**

```bash
# Terminal 1: Backend (runs on :5000)
cd Backend/server
npm run dev

# Terminal 2: Frontend (runs on :5173)
cd Frontend
npm run dev
```

Visit **http://localhost:5173** in your browser.

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` — Create new account
- `POST /api/auth/login` — User login with JWT

### Movies
- `GET /api/movies/trending` — Trending movies
- `GET /api/movies/search?q={query}` — Search movies
- `GET /api/movies/genre/{genre}` — Movies by genre
- `GET /api/movies/{id}` — Movie details

### Books
- `GET /api/books/trending` — Trending books
- `GET /api/books/search?q={query}` — Search books
- `GET /api/books/genre/{genre}` — Books by genre
- `GET /api/books/{id}` — Book details

### Interactions & Analytics
- `POST /api/interactions` — Log view/like/rate event
- `GET /api/interactions/history` — User activity history
- `GET /api/recommendations/movies` — Personalized movie suggestions
- `GET /api/recommendations/books` — Personalized book suggestions

### User Profile
- `GET /api/user/profile` — User details
- `PUT /api/user/profile` — Update profile
- `GET /api/user/analytics` — Dashboard analytics

---

## 🔐 Authentication Flow

```
Register/Login
    ↓
JWT Token stored in localStorage
    ↓
AuthContext manages user state globally
    ↓
ProtectedRoute checks auth status
    ↓
API requests include Authorization header
```

See `AuthContext` and api.js for implementation.

---

## 📊 Core Pages

| Page | Path | Description |
|------|------|-------------|
| **Home** | `/` | Hero section, trending movies/books, mood selector |
| **Movies** | `/movies` | Browse movies with genre filters & search |
| **Movie Detail** | `/movie/:id` | Full movie info, cast, similar movies, rating |
| **Books** | `/books` | Browse books with genre filters & search |
| **Book Detail** | `/book/:id` | Book info, description, preview link, rating |
| **Recommendations** | `/recommendations` | AI-powered personalized suggestions |
| **Dashboard** | `/dashboard` | Analytics charts, activity history, engagement stats |
| **Profile** | `/profile` | User settings, genre preferences, mood selection |
| **Login** | `/login` | User authentication |
| **Register** | `/register` | Account creation with genre selection |

---

## 🎨 Design System

### Color Palette
- **Primary Gradient** — `#FFD700` → `#FF69B4` → `#FF4500`
- **Dark Background** — `#0D0608`
- **Glass Border** — `rgba(255, 105, 180, 0.2)`
- **Accent** — `#FF8FAB` (Blush Pink)

### UI Components
- **Glass Cards** — Frosted effect with backdrop blur
- **Gradient Text** — Animated color shifts
- **Glow Buttons** — With shadow effects
- **Star Ratings** — Interactive 5-star system
- **Loading Shimmer** — Skeleton screens during fetch

See index.css for all animations and utility classes.

---

## 🔧 Development Workflow

### Frontend Development
```bash
cd Frontend
npm run dev          # Start Vite dev server
npm run build        # Production build
npm run preview      # Preview production build
```

### Backend Development
```bash
cd Backend/server
npm run dev          # Start with nodemon
npm start            # Production start
```

### Key Tools
- **Vite** — Lightning-fast builds
- **Tailwind CSS** — Utility-first styling
- **Recharts** — Chart components
- **Axios** — HTTP client
- **Mongoose** — MongoDB ORM

---

## 📈 Recommendation Algorithm

The hybrid recommendation engine combines:

1. **Content-Based Filtering** — Suggests items similar to rated content
2. **Collaborative Filtering** — Finds users with similar tastes and recommends their favorites
3. **Mood-Based Matching** — Maps user mood to genre preferences

Example:
```
User rates Action movies highly
    ↓
Content filter suggests similar Action/Sci-Fi films
    ↓
Collaborative filter finds users with same taste
    ↓
Their rated books → recommended to this user
```

---

## 🚧 Future Enhancements

- [ ] Social features (friend lists, shared watchlists)
- [ ] Advanced filtering (year, director, author)
- [ ] Email notifications for recommendations
- [ ] Dark/light theme toggle
- [ ] Offline support (PWA)
- [ ] Mobile app (React Native)
- [ ] Advanced analytics (trending genres, peak hours)
- [ ] Link for where to watch

---

## 📝 License

This project is open source and available under the MIT License.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📬 Support

For issues, questions, or feature requests, please open an issue on GitHub.

---

**Made by Kurapati Isha Sree**