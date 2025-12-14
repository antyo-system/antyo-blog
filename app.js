const express = require("express");
const fs = require("fs");
const path = require("path");
const session = require("express-session");

const app = express();
const PORT = 3000;

// ====== BASIC SETUP ======
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: "super-secret-antyo", // ganti kalau mau
    resave: false,
    saveUninitialized: false,
  })
);

const ARTICLES_DIR = path.join(__dirname, "articles");

// ====== HELPER FUNCTIONS ======
function getAllArticles() {
  if (!fs.existsSync(ARTICLES_DIR)) fs.mkdirSync(ARTICLES_DIR);

  const files = fs.readdirSync(ARTICLES_DIR);
  return files
    .filter((f) => f.endsWith(".json"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(ARTICLES_DIR, file));
      const data = JSON.parse(raw);
      const id = path.basename(file, ".json");
      return { id, ...data };
    })
    // sort by date descending (optional)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

function getArticleById(id) {
  const filePath = path.join(ARTICLES_DIR, `${id}.json`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath);
  return JSON.parse(raw);
}

function saveArticle(id, data) {
  if (!fs.existsSync(ARTICLES_DIR)) fs.mkdirSync(ARTICLES_DIR);
  const filePath = path.join(ARTICLES_DIR, `${id}.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function deleteArticle(id) {
  const filePath = path.join(ARTICLES_DIR, `${id}.json`);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

// ====== AUTH MIDDLEWARE ======
function requireLogin(req, res, next) {
  if (req.session && req.session.loggedIn) {
    next();
  } else {
    res.redirect("/login");
  }
}

// ====== ROUTES: GUEST SECTION ======

// redirect root ke /home
app.get("/", (req, res) => {
  res.redirect("/home");
});

// Home page: list artikel
app.get("/home", (req, res) => {
  const q = req.query.q?.toLowerCase() || "";
  const page = parseInt(req.query.page) || 1;
  const perPage = 5;

  const allArticles = getAllArticles().filter(a =>
    a.title.toLowerCase().includes(q) ||
    a.content.toLowerCase().includes(q)
  );

  const totalPages = Math.ceil(allArticles.length / perPage);
  const start = (page - 1) * perPage;
  const articles = allArticles.slice(start, start + perPage);

  // 🔹 Kirim variabel 'q', 'page', dan 'totalPages' ke view
  res.render("home", { articles, q, page, totalPages });
});



// Article detail page
const { marked } = require("marked");
app.get("/article/:id", (req, res) => {
  const article = getArticleById(req.params.id);
  if (!article) {
    return res.status(404).send("Article not found");
  }
   // 🔹 Ubah markdown ke HTML
  const htmlContent = marked(article.content);
  res.render("article", { article });
});

// ====== AUTH PAGES ======
app.get("/login", (req, res) => {
  res.render("login", { error: null });
});

// Tambahkan di paling atas file app.js
require("dotenv").config();

// Ambil username & password dari .env
const ADMIN_USER = process.env.ADMIN_USER;
const ADMIN_PASS = process.env.ADMIN_PASS;

// ...kode di bawah tetap sama
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN_USER && password === ADMIN_PASS) {
    req.session.loggedIn = true;
    res.redirect("/admin");
  } else {
    res.render("login", { error: "Invalid username or password" });
  }
});

app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/home");
  });
});

// ====== ADMIN SECTION ======

// Dashboard
app.get("/admin", requireLogin, (req, res) => {
  const articles = getAllArticles();
  res.render("admin", { articles });
});

// New Article form
app.get("/new", requireLogin, (req, res) => {
  res.render("new");
});

app.post("/new", requireLogin, (req, res) => {
  const { title, content } = req.body;
  const id = Date.now().toString();

  // 🔹 Auto-generate tanggal otomatis dalam format yang rapi
  const date = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const article = { title, date, content };
  saveArticle(id, article);

  res.redirect("/admin");
});


// Edit Article form
app.get("/edit/:id", requireLogin, (req, res) => {
  const article = getArticleById(req.params.id);
  if (!article) {
    return res.status(404).send("Article not found");
  }
  res.render("edit", { id: req.params.id, article });
});

app.post("/edit/:id", requireLogin, (req, res) => {
  const { title, date, content } = req.body;
  const article = { title, date, content };
  saveArticle(req.params.id, article);
  res.redirect("/admin");
});

// Delete Article
app.post("/delete/:id", requireLogin, (req, res) => {
  deleteArticle(req.params.id);
  res.redirect("/admin");
});

// ====== START SERVER ======
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
