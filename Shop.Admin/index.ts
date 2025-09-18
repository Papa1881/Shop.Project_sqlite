import express, { Request, Response, NextFunction } from "express";
import layouts from "express-ejs-layouts";
import path from "path";
import { productsRouter } from "./routes/products.controller";

export function ShopAdmin() {
  const app = express();
  app.use(layouts);
  app.set("view engine", "ejs");
  app.set("views", path.join(process.cwd(), "Shop.Admin", "views"));
  app.use(express.urlencoded({ extended: true }));

  app.use((req: Request, res: Response, next: NextFunction) => {
    (res.locals as any).location = (req.headers.host || "") + req.originalUrl;
    next();
  });

  app.use("/", productsRouter);
  return app;
}