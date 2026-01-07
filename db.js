import Database from "better-sqlite3";

const db = new Database("./data/database.sqlite");

db.prepare(
  "CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, author TEXT, year INTEGER)"
).run();

export const getAllBooks = () => {
  return db.prepare("SELECT * FROM products").all();
};

export const getBookbyId = (id) => {
  return db.prepare("SELECT * FROM products WHERE id = ? ").get(id);
};

export const createBook = (title, author, year) => {
  return db
    .prepare("INSERT INTO products (title, author, year) VALUES (?,?,?)")
    .run(title, author, year);
};

export const updateBook = (id, title, author, year) => {
  return db
    .prepare(
      "UPDATE products SET title = ? , author = ? , year = ?  WHERE id = ?"
    )
    .run(title, author, year, id);
};

export const deleteBook = (id) => {
  return db.prepare("DELETE FROM products WHERE id = ?").run(id);
};

export default db;