import { describe, it, expect } from "vitest";
import { FolderService } from "../../core/services/FolderService";

const mockFolders = [
    { id: 1, name: "root", parentId: null, path: "/", depth: 0, createdAt: new Date(), updatedAt: new Date() },
    { id: 2, name: "A", parentId: 1, path: "/A", depth: 1, createdAt: new Date(), updatedAt: new Date() },
    { id: 3, name: "B", parentId: 1, path: "/B", depth: 1, createdAt: new Date(), updatedAt: new Date() }
];

const mockFolderRepo = {
    getAll: async () => mockFolders,
    getChildren: async (id: number) => mockFolders.filter(f => f.parentId === id),
    getById: async () => null,
    searchByName: async () => []
};

const mockFileRepo = {
    getByFolder: async (_: number) => [],
    searchByName: async () => []
};

describe("FolderService", () => {
    it("builds full tree", async () => {
        const svc = new FolderService(mockFolderRepo as any, mockFileRepo as any);
        const tree = await svc.getFullTree();
        expect(tree.length).toBe(1);
        expect(tree[0].children.length).toBe(2);
    });
});
