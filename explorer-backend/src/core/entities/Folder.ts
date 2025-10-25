export interface Folder {
    id: number;
    name: string;
    parentId: number | null;
    path: string;
    depth: number;
    createdAt: Date;
    updatedAt: Date;
}
