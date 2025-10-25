import type { Folder } from "../entities/Folder";

export interface IFolderRepository {
    getAll(): Promise<Folder[]>;
    getChildren(folderId: number): Promise<Folder[]>;
    getById(id: number): Promise<Folder | null>;
    searchByName(q: string, limit: number, offset: number): Promise<Folder[]>;
}
