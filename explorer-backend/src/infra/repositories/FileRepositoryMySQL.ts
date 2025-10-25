import type { IFileRepository } from "../../core/ports/IFileRepository";
import type { FileEntity } from "../../core/entities/File";
import { pool } from "../../infra/db/mysql";

export class FileRepositoryMySQL implements IFileRepository {
    async getByFolder(folderId: number): Promise<FileEntity[]> {
        const [rows] = await pool.query(
            `SELECT id, folder_id AS folderId, name, size_bytes AS sizeBytes, mime_type AS mimeType,
              created_at AS createdAt, updated_at AS updatedAt
       FROM files WHERE folder_id = ? ORDER BY name ASC`,
            [folderId]
        );
        return rows as FileEntity[];
    }
    async searchByName(q: string, limit: number, offset: number): Promise<FileEntity[]> {
        const like = `%${q}%`;
        const [rows] = await pool.query(
            `SELECT id, folder_id AS folderId, name, size_bytes AS sizeBytes, mime_type AS mimeType,
              created_at AS createdAt, updated_at AS updatedAt
       FROM files WHERE name LIKE ? ORDER BY name ASC LIMIT ? OFFSET ?`,
            [like, limit, offset]
        );
        return rows as FileEntity[];
    }
}
