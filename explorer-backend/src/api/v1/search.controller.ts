import { Hono } from "hono";
import { z } from "zod";
import { zValidator } from "@hono/zod-validator";
import { FolderRepositoryMySQL } from "../../infra/repositories/FolderRepositoryMySQL";
import { FileRepositoryMySQL } from "../../infra/repositories/FileRepositoryMySQL";
import { SearchService } from "../../core/services/SearchService";

const foldersRepo = new FolderRepositoryMySQL();
const filesRepo = new FileRepositoryMySQL();
const searchService = new SearchService(foldersRepo, filesRepo);

export const searchRouter = new Hono();

searchRouter.get(
    "/",
    zValidator(
        "query",
        z.object({
            q: z.string().min(1),
            limit: z.string().optional(),
            page: z.string().optional()
        })
    ),
    async (c) => {
        const { q, limit = "50", page = "1" } = c.req.valid("query");
        const data = await searchService.search(q, Number(limit), Number(page));
        return c.json({ data });
    }
);
