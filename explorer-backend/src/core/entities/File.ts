export interface FileEntity {
    id: number;
    folderId: number;
    name: string;
    sizeBytes: number;
    mimeType: string | null;
    createdAt: Date;
    updatedAt: Date;
}
