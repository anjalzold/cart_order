const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("cafe.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS menu (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    price INTEGER NOT NULL
  )
`);

const count = db.prepare("SELECT COUNT(*) AS n FROM menu").get().n;
if (count === 0) {
  const insert = db.prepare("INSERT INTO menu (name, price) VALUES (?, ?)");
  insert.run("Latte", 200);
  insert.run("Tea", 100);
  insert.run("Brownie", 150);
}

console.log(db.prepare("SELECT * FROM menu").all());