require("dotenv").config();

const express = require("express");
const app = express();

app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));

// In-memory data (demo only)
let notes = [];
let nextId = 1;

/* --------------------
   DEMO ROUTES
-------------------- */

app.get("/time", (req, res) => {
  res.send(`<p>The time is: ${new Date().toLocaleTimeString()}</p>`);
});

/* --------------------
   NOTES CRUD (htmx)
-------------------- */

// Render notes list
app.get("/notes/list", (req, res) => {
  res.send(renderNotes());
});

// Create note
app.post("/notes", (req, res) => {
  const text = req.body.text?.trim();
  if (text) {
    notes.push({ id: nextId++, text });
  }
  res.send(renderNotes());
});

// Delete note
app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  notes = notes.filter(n => n.id !== id);
  res.send(renderNotes());
});

/* --------------------
   HELPERS
-------------------- */

function renderNotes() {
  if (notes.length === 0) {
    return `<p><em>No notes yet.</em></p>`;
  }

  return `
    <ul>
      ${notes
        .map(
          note => `
            <li>
              ${note.text}
              <button
                hx-delete="/notes/${note.id}"
                hx-target="#notes"
                hx-swap="innerHTML">
                ❌
              </button>
            </li>
          `
        )
        .join("")}
    </ul>
  `;
}

/* --------------------
   SERVER
-------------------- */

const PORT = process.env.PORT || 3333;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
