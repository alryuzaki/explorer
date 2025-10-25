import type { IFolderRepository } from "../ports/IFolderRepository";
import type { IFileRepository } from "../ports/IFileRepository";

export class SearchService {
    constructor(
        private folders: IFolderRepository,
        private files: IFileRepository
    ) { }

    async search(q: string, limit = 50, page = 1) {
        const offset = (page - 1) * limit;
        const [folders, files] = await Promise.all([
            this.folders.searchByName(q, limit, offset),
            this.files.searchByName(q, limit, offset)
        ]);
        return { folders, files, page, limit };
    }
}
