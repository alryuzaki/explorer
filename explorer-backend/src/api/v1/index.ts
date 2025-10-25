import { Hono } from "hono";
import { folderRouter } from "./folder.controller";
import { searchRouter } from "./search.controller";

export const v1 = new Hono().basePath("/api/v1");
v1.route("/folders", folderRouter);
v1.route("/search", searchRouter);
