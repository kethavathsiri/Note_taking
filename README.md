# Note-Taking Web App

A full-stack note-taking application built with modern web technologies, providing real-time CRUD operations with a responsive and intuitive user interface.

## Features

- **Create Notes**: Instantly add new notes with a clean and simple interface.  
- **Read Notes**: View all your notes in an organized, easy-to-browse format.  
- **Update Notes**: Edit existing notes in real-time with automatic synchronization.  
- **Delete Notes**: Remove notes with a single click.  
- **Search Notes**: Quickly find notes by title using the search bar.  
- **Mark Important Notes**: Highlight and prioritize important notes.  
- **Real-Time Synchronization**: All changes are instantly reflected across the application.  
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices.  

## Tech Stack

- **Frontend**: ReactJS, Tailwind CSS  
- **Backend**: Node.js, Express.js  
- **Database**: MongoDB  
- **Caching / Rate Limiting**: Upstash  

## Getting Started

### Prerequisites

- Node.js (v14 or higher)  
- npm or yarn  
- MongoDB (local or MongoDB Atlas account)  

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd note-taking-app

2.Install backend dependencies:

cd backend
npm install

3.Install frontend dependencies:

cd ../frontend
npm install

Configuration

Create .env files:

Backend (backend/.env):

MONGODB_URI=your_mongodb_connection_string
PORT=5000
UPSTASH_REDIS_URL=your_upstash_url
UPSTASH_REDIS_TOKEN=your_upstash_token

Frontend (frontend/.env):

REACT_APP_API_URL=http://localhost:5000


Running the Application

1.Start the backend:

cd backend
npm start


2.Start the frontend:

cd frontend
npm start


note-taking-app/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── notesController.js
│   ├── middleware/
│   │   └── rateLimiter.js
│   ├── models/
│   │   └── Note.js
│   ├── routes/
│   │   └── notesRoutes.js
│   ├── upstash.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── NavBar.jsx
│   │   │   ├── NoteCard.jsx
│   │   │   ├── NotesNotFound.jsx
│   │   │   └── RateLimitedUI.jsx
│   │   ├── lib/
│   │   │   └── axios.js
│   │   ├── pages/
│   │   │   ├── CreatePage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── NoteDetailPage.jsx
│   │   │   └── SearchNote.jsx
│   │   ├── services/
│   │   │   └── noteService.js
│   │   └── utils.js
│   ├── package.json
│   └── tailwind.config.js
└── README.md


