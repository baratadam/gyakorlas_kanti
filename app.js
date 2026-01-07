import express from "express";
import * as db from "./data/db.js";

const app = express();
const PORT = 3311;

app.use(express.json());

app.get("/api/books", (req, res) => {
  const allBooks = db.getAllBooks();
  if (allBooks.length === 0) {
    return res.status(404).json("Nincsenek könyvek az adatbázisban");
  }
  return res.status(200).json(allBooks);
});

app.post("/api/books", (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author || !year) {
    return res.status(400).json("A könyv adatai nem találhatóak");
  }
  db.createBook(title, author, year);
  return res.status(201).json({ message: "Könyv sikeresen létrehozva" });
});

app.put("/api/books/:id", (req, res) => {
  const id = +req.params.id;
  const book = db.getBookbyId(id);
  if (!book) {
    return res.status(404).json("A könyv nem található");
  }
  const { title, author, year } = req.body;
  if (!title || !author || !year) {
    return res.status(400).json("A könyv adatai nem találhatóak");
  }
  db.updateBook(id, title, author, year);
  return res.status(200).json("Sikeres módosítás!");
});

app.delete("/api/books/:id", (req, res) => {
  const id = +req.params.id;
  const book = db.getBookbyId(id);
  if (!book) {
    return res.status(404).json("A könyv nem található");
  }
  db.deleteBook(id);
  return res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


export default app;