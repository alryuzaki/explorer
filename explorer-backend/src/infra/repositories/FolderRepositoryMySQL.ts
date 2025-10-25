import type { IFolderRepository } from "../../core/ports/IFolderRepository";
import type { Folder } from "../../core/entities/Folder";
import { pool } from "../../infra/db/mysql";

export class FolderRepositoryMySQL implements IFolderRepository {
    async getAll(): Promise<Folder[]> {
        const [rows] = await pool.query(`
      SELECT id, name, parent_id AS parentId, path, depth, created_at AS createdAt, updated_at AS updatedAt
      FROM folders ORDER BY depth ASC, name ASC
    `);
        return rows as Folder[];
    }
    async getChildren(folderId: number): Promise<Folder[]> {
        const [rows] = await pool.query(
            `SELECT id, name, parent_id AS parentId, path, depth, created_at AS createdAt, updated_at AS updatedAt
       FROM folders WHERE parent_id = ? ORDER BY name ASC`,
            [folderId]
        );
        return rows as Folder[];
    }
    async getById(id: number): Promise<Folder | null> {
        const [rows] = await pool.query(
            `SELECT id, name, parent_id AS parentId, path, depth, created_at AS createdAt, updated_at AS updatedAt
       FROM folders WHERE id = ?`,
            [id]
        );
        const r = (rows as Folder[])[0];
        return r ?? null;
    }
    async searchByName(q: string, limit: number, offset: number): Promise<Folder[]> {
        const like = `%${q}%`;
        const [rows] = await pool.query(
            `SELECT id, name, parent_id AS parentId, path, depth, created_at AS createdAt, updated_at AS updatedAt
       FROM folders WHERE name LIKE ? ORDER BY name ASC LIMIT ? OFFSET ?`,
            [like, limit, offset]
        );
        return rows as Folder[];
    }
}
