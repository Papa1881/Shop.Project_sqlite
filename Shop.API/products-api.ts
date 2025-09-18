import { Router } from "express";
import { v4 as uuidv4 } from "uuid";
import { body, param, validationResult } from "express-validator";
import { db } from "../db";

export function ShopAPI() {
  const router = Router();

  const validate = (req: any, res: any) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) { res.status(400).send({ errors: errors.array() }); return false; }
    return true;
  };

  router.get("/products", (_req, res) => {
    const rows = db.prepare("SELECT product_id AS id, title, description, price FROM products ORDER BY title ASC").all();
    res.send(rows);
  });

  router.get<{ id: string }>("/products/:id",
    param("id").isUUID(),
    (req, res) => {
      if (!validate(req, res)) return;
      const id = req.params.id;
      const row: any = db.prepare("SELECT product_id AS id, title, description, price FROM products WHERE product_id = ?").get(id);
      if (!row) return res.status(404).send({ message: "Not found" });
      const imgs = db.prepare("SELECT image_id AS id, url, is_main AS main FROM product_images WHERE product_id = ? ORDER BY is_main DESC, image_id ASC").all(id);
      row.images = imgs;
      res.send(row);
    }
  );

  router.post("/products",
    body("title").isString().trim().isLength({ min: 1 }),
    body("description").optional().isString(),
    body("price").isFloat({ min: 0 }),
    body("images").optional().isArray(),
    (req, res) => {
      if (!validate(req, res)) return;
      const { title, description, price, images } = req.body as { title: string; description?: string; price: number; images?: { url: string; main?: boolean }[] };
      const id = uuidv4();
      db.prepare("INSERT INTO products(product_id, title, description, price) VALUES (?,?,?,?)").run(id, title, description || null, Number(price));
      if (Array.isArray(images) && images.length) {
        const insert = db.prepare("INSERT INTO product_images(image_id, url, product_id, is_main) VALUES (?,?,?,?)");
        const tx = db.transaction((imgs: { url: string; main?: boolean }[]) => {
          imgs.forEach(img => insert.run(uuidv4(), img.url, id, img.main ? 1 : 0));
        });
        tx(images);
      }
      const row = db.prepare("SELECT product_id AS id, title, description, price FROM products WHERE product_id = ?").get(id);
      res.status(201).send(row);
    }
  );

  router.delete<{ id: string }>("/products/:id",
    param("id").isUUID(),
    (req, res) => {
      if (!validate(req, res)) return;
      try {
        const info = db.prepare("DELETE FROM products WHERE product_id = ?").run(req.params.id);
        res.send({ deleted: info.changes || 0 });
      } catch (e: any) {
        res.status(409).send({ message: "Cannot delete product due to FK", error: e?.message });
      }
    }
  );

  router.get<{ id: string }>("/products/similar/:id",
    param("id").isUUID(),
    (req, res) => {
      if (!validate(req, res)) return;
      const id = req.params.id;
      const pairs = db.prepare("SELECT first_product, second_product FROM similar_products WHERE first_product = ? OR second_product = ?").all(id, id);
      if (pairs.length === 0) return res.send([]);
      const otherIds = pairs.map((p: any) => p.first_product === id ? p.second_product : p.first_product);
      const placeholders = otherIds.map(() => "?").join(",");
      const rows = db.prepare(`SELECT product_id AS id, title, description, price FROM products WHERE product_id IN (${placeholders})`).all(...otherIds);
      res.send(rows);
    }
  );

  router.post("/products/add-similar",
    body().isArray({ min: 1 }),
    body("*").custom((pair) => Array.isArray(pair) && pair.length === 2),
    body("*.*").isUUID(),
    (req, res) => {
      if (!validate(req, res)) return;
      const pairs: [string, string][] = req.body;
      const normalized = Array.from(new Set(pairs.filter(([a,b])=>a!==b).map(([a,b])=>a<b?`${a}|${b}`:`${b}|${a}`))).map(s=>s.split("|"));
      const insert = db.prepare("INSERT OR IGNORE INTO similar_products(first_product, second_product) VALUES (?,?)");
      const tx = db.transaction((vals: string[][]) => { vals.forEach(v => insert.run(v[0], v[1])); });
      tx(normalized as any);
      res.send({ inserted: normalized.length });
    }
  );

  router.post("/products/remove-similar",
    body().isArray({ min: 1 }),
    body("*").isUUID(),
    (req, res) => {
      if (!validate(req, res)) return;
      const ids: string[] = req.body;
      const placeholders = ids.map(() => "?").join(",");
      const stmt = db.prepare(`DELETE FROM similar_products WHERE first_product IN (${placeholders}) OR second_product IN (${placeholders})`);
      const info = stmt.run(...ids, ...ids);
      res.send({ deleted: info.changes || 0 });
    }
  );

  return router;
}