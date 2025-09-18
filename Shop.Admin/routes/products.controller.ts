import { Router } from "express";
import {
  getProduct,
  listProducts,
  createProduct,
  addSimilar,
  removeSimilar,
  getSimilar
} from "../services/product.model";

export const productsRouter = Router();

productsRouter.get("/", async (_req, res) => {
  try {
    const items = await listProducts();
    res.render("product/list", { items });
  } catch (e: any) {
    res.status(500).send("Admin failed to load products: " + (e?.message || e));
  }
});

productsRouter.get("/new-product", async (_req, res) => {
  const product = { id: "", title: "", description: "", price: 0 };
  res.render("product/product", { item: product, similarProducts: [], notSimilarProducts: [] });
});

productsRouter.get("/:id", async (req, res) => {
  const id = req.params.id;
  const item = await getProduct(id);
  if (!item) return res.status(404).send("Not found");

  const similar = await getSimilar(id);
  const all = await listProducts();
  const similarIds = new Set(similar.map(s => s.id));
  const notSimilar = all.filter(p => p.id !== id && !similarIds.has(p.id));

  res.render("product/product", {
    item,
    similarProducts: similar,
    notSimilarProducts: notSimilar
  });
});

productsRouter.post("/save/:id", async (req, res) => {
  const id = req.params.id;
  const toAdd = Array.isArray(req.body.addSimilar)
    ? req.body.addSimilar
    : (req.body.addSimilar ? [req.body.addSimilar] : []);
  const toRemove = Array.isArray(req.body.removeSimilar)
    ? req.body.removeSimilar
    : (req.body.removeSimilar ? [req.body.removeSimilar] : []);

  if (toAdd.length) await addSimilar(toAdd.map((sid: string) => [id, sid]));
  if (toRemove.length) await removeSimilar(toRemove);

  res.redirect(`/${process.env.ADMIN_PATH}/${id}`);
});

productsRouter.post("/save", async (req, res) => {
  const { title, description, price } = req.body;
  const product = await createProduct({ title, description, price });
  if (!product) return res.redirect(`/${process.env.ADMIN_PATH}`);
  res.redirect(`/${process.env.ADMIN_PATH}/${product.id}`);
});