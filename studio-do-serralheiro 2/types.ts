// Fix: Added type definitions for the application.
export enum Section {
  Gallery = 'gallery',
  Tools = 'tools',
  Doubts = 'doubts',
}

export interface PdfFile {
  id: string;
  name: string;
  url: string;
  coverUrl: string;
  size: number; // in bytes
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  link: string;
}

export interface ToastMessage {
  id: number;
  type: 'success' | 'error';
  message: string;
}
