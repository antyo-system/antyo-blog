# 📝 Antyo Personal Blog

A simple yet complete **filesystem-based blog system** built with **Node.js, Express, EJS, and Markdown support**.  
Includes admin authentication, auto-generated dates, search, and pagination — everything you need to manage articles easily.

---

## 🚀 Features

### 👤 Guest Section
- **Home Page**: Displays a paginated list of published articles.
- **Article Page**: Displays full article content rendered from Markdown.
- **Search Bar**: Instantly filter articles by title or content.

### 🔒 Admin Section
- **Login System**: Uses environment variables for secure authentication (`.env`).
- **Dashboard**: View, edit, or delete existing posts.
- **Add Article**: Create new posts — date auto-formatted automatically.
- **Edit/Delete**: Modify or remove existing articles.

---

## 🧱 Tech Stack

| Layer | Tech |
|-------|------|
| Backend | Node.js + Express |
| Template | EJS |
| Database | Filesystem (JSON per article) |
| Styling | Pure CSS |
| Markdown Parser | [marked](https://www.npmjs.com/package/marked) |
| Security | dotenv + express-session |

---

## ⚙️ Installation

1. Clone the project
   ```bash
   git clone https://github.com/yourusername/personal-blog.git
   cd personal-blog
Install dependencies

npm install


Create a .env file

ADMIN_USER=antyo
ADMIN_PASS=supersecret


Start the server

npm start


Visit your blog
Open http://localhost:3000

🪄 Added Features (Enhancements)
🧾 1. Auto-Formatted Date

No need to type dates manually — each article automatically gets a date like:

December 14, 2025

💾 2. Markdown Support

Write articles using Markdown syntax (like Notion or Medium):

# Hello World
Welcome to my **Antyo Blog**.


Rendered automatically as HTML via marked.

🔐 3. Persistent Admin via .env

Environment variables securely store admin credentials:

ADMIN_USER=antyo
ADMIN_PASS=supersecret

🔍 4. Search Feature

Search bar on /home lets visitors filter posts by keyword instantly.

🧭 5. Pagination

Blog lists only 5 posts per page with “Next →” and “← Prev” navigation.

🧩 Folder Structure
personal-blog/
│
├── app.js
├── package.json
├── .env
├── articles/
│   └── 1734149222213.json
│
├── views/
│   ├── admin.ejs
│   ├── article.ejs
│   ├── edit.ejs
│   ├── home.ejs
│   ├── login.ejs
│   └── new.ejs
│
├── public/
│   └── styles.css
└── README.md

🛠️ Commands
Command	Description
npm start	Start server on port 3000
npm install	Install dependencies
npm run dev	(optional) for nodemon if configured
🧠 Future Enhancements

Comment system

Article tags & categories

“Sort by date” toggle (Newest ↔ Oldest)

Database migration (MongoDB or SQLite)

Image uploads for articles

🧑‍💻 Author

Antyo

https://roadmap.sh/projects/personal-blog