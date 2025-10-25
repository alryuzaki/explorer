import type { FileEntity } from "../entities/File";

export interface IFileRepository {
    getByFolder(folderId: number): Promise<FileEntity[]>;
    searchByName(q: string, limit: number, offset: number): Promise<FileEntity[]>;
}
