const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("cafe.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS menu (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price INTEGER NOT NULL
  )
`);

const insert = db.prepare("INSERT INTO menu (name, price) VALUES (?, ?)");
insert.run("Latte", 200);
insert.run("Tea", 100);

console.log(db.prepare("SELECT * FROM menu").all());
console.log(db.prepare("SELECT name FROM menu WHERE price < ?").all(150));
console.log(db.prepare("SELECT name,price FROM menu ORDER BY price DESC").all())