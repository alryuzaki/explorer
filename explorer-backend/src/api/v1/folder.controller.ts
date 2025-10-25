import { Hono } from "hono";
import { z } from "zod";
import { zValidator } from "@hono/zod-validator";
import { FolderRepositoryMySQL } from "../../infra/repositories/FolderRepositoryMySQL";
import { FileRepositoryMySQL } from "../../infra/repositories/FileRepositoryMySQL";
import { FolderService } from "../../core/services/FolderService";

const foldersRepo = new FolderRepositoryMySQL();
const filesRepo = new FileRepositoryMySQL();
const service = new FolderService(foldersRepo, filesRepo);

export const folderRouter = new Hono();

folderRouter.get("/tree", async (c) => {
    const tree = await service.getFullTree();
    return c.json({ data: tree });
});

folderRouter.get(
    "/:id/children",
    zValidator("param", z.object({ id: z.string().regex(/^\d+$/) })),
    async (c) => {
        const id = Number(c.req.param("id"));
        const result = await service.getChildren(id);
        return c.json({ data: result });
    }
);
