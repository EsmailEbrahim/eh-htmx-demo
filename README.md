[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://eh-htmx-demo.onrender.com)

# htmx Demo (Node + Express)

👨‍💻 By **Esmail Ebrahim Hamza** ([@EsmailEbrahim](https://github.com/EsmailEbrahim))

🚀 **Live Demo:** https://eh-htmx-demo.onrender.com

A minimal example project demonstrating **htmx** with a Node.js + Express backend.

This repo is intended as a **reference project** for learning and experimenting with htmx.

---

## 🚀 What this demo shows

- Using **htmx without a frontend framework**
- Making server requests with HTML attributes
- Partial page updates without JavaScript
- Serving htmx locally (no CDN dependency)

---

## 📁 Project Structure


```

.  
├── server.js  
├── package.json  
├── package-lock.json  
├── .env.example  
├── .gitignore  
└── public  
	├── index.html  
  ├── notes.html
	└── htmx.min.js

```

---

## 🧠 How htmx works here

This button:

```html
<button 
  hx-get="/time"
  hx-target="#output"
  hx-swap="innerHTML">
  Get Current Time
</button>

```

-   Sends a GET request to `/time`
    
-   Receives HTML from the server
    
-   Replaces the contents of `#output`
    
-   No page reload
    
-   No JavaScript written by you
    

----------

## 🛠️ Run Locally

```bash
git clone <this-repo>
cd eh-htmx-demo
npm install
npm start

```

Visit:

```
http://localhost:3333

```

----------

## 🌍 Deployment

### 🔴 Live Demo
👉 https://eh-htmx-demo.onrender.com

> ⚠️ Note: The demo is hosted on Render’s free tier and may take a few seconds to wake up on first load.

This app is ready to deploy on:

-   Render
    
-   Railway
    
-   Fly.io
    
-   Any Node.js hosting provider
    

Deployment command:

```
npm start

```

Port is read from `process.env.PORT`, which most platforms provide automatically.

----------

## 📚 Resources

-   [https://htmx.org](https://htmx.org/)
    
-   [https://expressjs.com](https://expressjs.com/)
    

----------

## 👤 Author

**Esmail Ebrahim Hamza**  
GitHub: [@EsmailEbrahim](https://github.com/EsmailEbrahim)

----------

## 📄 License

ISC

---