export interface FolderDTO {
    id: number;
    name: string;
    parentId: number | null;
    path: string;
    depth: number;
}

export interface FileDTO {
    id: number;
    folderId: number;
    name: string;
    sizeBytes: number;
    mimeType: string | null;
}

export interface TreeNodeDTO extends FolderDTO {
    children: TreeNodeDTO[];
}
