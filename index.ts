import express, { Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import { ShopAPI } from "./Shop.API/products-api";
import { ShopAdmin } from "./Shop.Admin";

dotenv.config();

const server = express();
server.use(express.json());
server.use(express.urlencoded({ extended: true }));

server.use("/" + (process.env.API_PATH || "api"), ShopAPI());
server.use("/" + (process.env.ADMIN_PATH || "admin"), ShopAdmin());

const clientDist = path.resolve(process.cwd(), "Shop.Client", "dist");
server.use(express.static(clientDist));
server.get("*", (_req: Request, res: Response) => {
  res.sendFile(path.join(clientDist, "index.html"));
});

const PORT = Number(process.env.LOCAL_PORT || 3000);
server.listen(PORT, () => console.log(`http://localhost:${PORT}`));
