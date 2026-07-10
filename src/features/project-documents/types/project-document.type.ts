export interface ProjectDocument {
  id: string;

  projectId: string;

  fileName: string;
  originalName: string;

  fileUrl: string;
  fileSize: number;
  mimeType: string;

  uploadedBy: string;

  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    avatarUrl: string | null;
  };
}
