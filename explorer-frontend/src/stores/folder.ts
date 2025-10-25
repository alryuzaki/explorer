import { defineStore } from "pinia";
import { http } from "../api/http";
import type { TreeNodeDTO, FolderDTO, FileDTO } from "../types";

export const useFolderStore = defineStore("folder", {
    state: () => ({
        tree: [] as TreeNodeDTO[],
        selectedFolder: null as FolderDTO | null,
        rightFolders: [] as FolderDTO[],
        rightFiles: [] as FileDTO[],
        loading: false,
        searchResults: { folders: [] as FolderDTO[], files: [] as FileDTO[] }
    }),
    actions: {
        async loadTree() {
            this.loading = true;
            try {
                const { data } = await http.get("/folders/tree");
                this.tree = data.data;
            } finally { this.loading = false; }
        },
        async loadChildren(folderId: number) {
            const { data } = await http.get(`/folders/${folderId}/children`);
            this.rightFolders = data.data.folders;
            this.rightFiles = data.data.files;
            this.selectedFolder = this.findInTree(folderId) ?? null;
            this.searchResults = { folders: [], files: [] };
        },
        async search(q: string) {
            const { data } = await http.get(`/search`, { params: { q, limit: 50, page: 1 } });
            this.searchResults = data.data;
        },
        findInTree(id: number): TreeNodeDTO | null {
            const dfs = (nodes: TreeNodeDTO[]): TreeNodeDTO | null => {
                for (const n of nodes) {
                    if (n.id === id) return n;
                    const found = dfs(n.children || []);
                    if (found) return found;
                }
                return null;
            };
            return dfs(this.tree);
        }
    }
});
