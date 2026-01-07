# 🎬 Movie Explorer App

A React.js Movie Explorer application built using the **OMDb API**.  
This project was developed as part of a **2-hour machine test**, focusing on React fundamentals, API integration, routing, and state management, while closely following the provided Figma design.

---

## 📱 App Overview

The Movie Explorer App allows users to:
- Search and browse movies
- View detailed movie information
- Book a movie by selecting date and time
- View booking confirmation with ticket details

The application contains **3 main screens**:

1. **Movie Listing & Search**
2. **Movie Details**
3. **Booking Screen**

---

## ✨ Features

### 🏠 Home Screen (Movie Listing)
- Search movies by title using OMDb API
- Displays movies in a horizontal scrollable list
- Shows:
  - Movie Poster (fallback if unavailable)
  - Title
  - Year
- Pagination support (OMDb returns 10 results per page)
- Random movies displayed when search input is empty
- Separate **Trending Movies Near You** section (fetched once and kept stable)

---

### 🎥 Movie Details Screen
- Displays detailed information about the selected movie:
  - Poster
  - Title
  - Year
  - Genre
  - Director
  - IMDb Rating
- Allows users to select:
  - Date
  - Show time
- Clean cinematic UI with gradients and overlays

---

### 🎟 Booking Screen
- Displays booking confirmation
- Shows:
  - Selected movie details
  - Chosen date and time
  - Ticket-style UI with barcode
- Booking data passed using React Router state

---

## 🔌 API Integration (OMDb)

### 📌 List Movies
https://www.omdbapi.com/?apikey=d2de79a6&s=avengers&page=1


### 📌 Movie Details
https://www.omdbapi.com/?apikey=d2de79a6&i=tt0848228&plot=full



---

## 🛠 Tech Stack

- **React.js**
- **React Router DOM**
- **Tailwind CSS**
- **OMDb API**
- **Vite**

---

## 🧠 Key Concepts Used

- React Hooks (`useState`, `useEffect`, `useRef`)
- Debounced search
- Pagination handling
- Conditional rendering based on route
- Lifting state up
- API error handling
- Responsive & modern UI with Tailwind CSS

---

## 🎨 Design Reference (Figma)

The UI closely follows the provided Figma design

---

## 🚀 How to Run the Project

```bash
# Install dependencies
npm install

# Start development server
npm run dev


👨‍💻 Author

Muhammed Fayiz T V
MERN Stack Developer
📍 Kerala, India