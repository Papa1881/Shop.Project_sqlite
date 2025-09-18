import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const DB_FILE = process.env.DB_FILE || "./data/shop.db";
const dir = path.dirname(DB_FILE);
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

export const db = new Database(DB_FILE);
db.pragma("journal_mode = WAL");

db.exec(`
CREATE TABLE IF NOT EXISTS products (
  product_id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  price REAL NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS product_images (
  image_id TEXT PRIMARY KEY,
  url TEXT NOT NULL,
  product_id TEXT NOT NULL,
  is_main INTEGER NOT NULL DEFAULT 0,
  FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS similar_products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_product  TEXT NOT NULL,
  second_product TEXT NOT NULL,
  UNIQUE(first_product, second_product)
);
`);

const row = db.prepare("SELECT COUNT(*) AS c FROM products").get() as { c: number } | undefined;
const count = row?.c ?? 0;
if (count === 0) {
  const insertP = db.prepare("INSERT INTO products(product_id, title, description, price) VALUES (?,?,?,?)");
  insertP.run('11111111-1111-1111-1111-111111111111', 'Galaxy A52', 'Samsung midrange', 399.00);
  insertP.run('22222222-2222-2222-2222-222222222222', 'Phone X', 'Brand X flagship', 699.00);
  insertP.run('33333333-3333-3333-3333-333333333333', 'iPhone SE', 'Compact Apple', 429.00);
  insertP.run('44444444-4444-4444-4444-444444444444', 'Zenfone 8', 'Asus compact', 599.00);
  insertP.run('55555555-5555-5555-5555-555555555555', 'Moto G60', 'Motorola budget', 299.00);

  const insertI = db.prepare("INSERT INTO product_images(image_id, url, product_id, is_main) VALUES (?,?,?,?)");
  insertI.run('aaaaaaa1-aaaa-aaaa-aaaa-aaaaaaaaaaa1', 'https://via.placeholder.com/600x400?text=Galaxy+A52', '11111111-1111-1111-1111-111111111111', 1);
  insertI.run('aaaaaaa2-aaaa-aaaa-aaaa-aaaaaaaaaaa2', 'https://via.placeholder.com/600x400?text=Phone+X', '22222222-2222-2222-2222-222222222222', 1);
  insertI.run('aaaaaaa3-aaaa-aaaa-aaaa-aaaaaaaaaaa3', 'https://via.placeholder.com/600x400?text=iPhone+SE', '33333333-3333-3333-3333-333333333333', 1);
}