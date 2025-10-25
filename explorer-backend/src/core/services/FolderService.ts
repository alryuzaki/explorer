import type { IFolderRepository } from "../ports/IFolderRepository";
import type { IFileRepository } from "../ports/IFileRepository";

export class FolderService {
    constructor(
        private folders: IFolderRepository,
        private files: IFileRepository
    ) { }

    async getFullTree(): Promise<any[]> {
        const all = await this.folders.getAll();
        const byParent = new Map<number | null, any[]>();
        for (const f of all) {
            const key = f.parentId;
            const arr = byParent.get(key) ?? [];
            arr.push({ ...f, children: [] as any[] });
            byParent.set(key, arr);
        }
        const attach = (node: any) => {
            const children = byParent.get(node.id) ?? [];
            node.children = children;
            for (const c of children) attach(c);
        };
        const roots = byParent.get(null) ?? [];
        for (const r of roots) attach(r);
        return roots;
    }

    async getChildren(folderId: number) {
        const folders = await this.folders.getChildren(folderId);
        const files = await this.files.getByFolder(folderId);
        return { folders, files };
    }
}
