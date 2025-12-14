# 🧠 Project Notes – Antyo Blog Development Journey

---

## 🧩 Major Additions Implemented
| Feature | Description |
|----------|--------------|
| **Auto Date Generation** | Automatically formats article date when posting |
| **Markdown Rendering** | Allows writing articles in Markdown format via `marked` |
| **Sanitization (optional)** | Planned via `dompurify` + `jsdom` for XSS protection |
| **.env Authentication** | Moved admin credentials from hardcoded values to environment variables |
| **Search Functionality** | Added GET-based search query on `/home` page |
| **Pagination** | Displayed 5 articles per page with previous/next navigation |
| **UI Polishing** | Applied minimalist card UI, typography, and spacing with custom CSS |
| **Footer Branding** | Added “Powered by ANTYO System ⚙️” footer to all pages |

---

## 🧰 Key Libraries Installed
```bash
npm install express ejs express-session marked dotenv
🧱 Errors We Encountered & Fixed
Error	Cause	Fix
Unexpected token }	Extra closing brace in /login route	Removed duplicate } after route
username is not defined	Code outside function block	Deleted duplicate if-block after app.post("/login")
q is not defined	Variable not passed from route	Added default var q = '' at top of home.ejs
Cannot access 'q' before initialization	Used const instead of var	Replaced with var for safe global fallback
page is not defined	Pagination vars missing	Added fallback page = 1 and totalPages = 1 in home.ejs

✅ Lessons Learned
var is function-scoped, safer for EJS global variables.

Always pass all required variables from res.render().

.env helps avoid hardcoding credentials and improves security.

Use Markdown for flexible article writing.

Simple pagination improves UX even for small blog sites.

🪄 Future Ideas
Sorting system (Newest ↔ Oldest)

Categories/tags

User comments & likes

Draft mode

Dark mode theme switcher

Deploy to Render or Railway

Logged by Antyo — December 2025