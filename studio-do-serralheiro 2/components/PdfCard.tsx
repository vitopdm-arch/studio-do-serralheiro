
import React from 'react';
import { PdfFile } from '../types';

interface PdfCardProps {
  pdf: PdfFile;
}

const PdfCard: React.FC<PdfCardProps> = ({ pdf }) => {
  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  return (
    <a href={pdf.url} target="_blank" rel="noopener noreferrer" className="group block">
      <div className="relative overflow-hidden rounded-lg bg-gray-800 shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:shadow-blue-500/50">
        <img
          src={pdf.coverUrl}
          alt={`Capa de ${pdf.name}`}
          className="w-full h-auto aspect-[4/5.65] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 p-3 w-full">
          <h3 className="text-sm font-bold text-white truncate group-hover:whitespace-normal">{pdf.name}</h3>
          <p className="text-xs text-gray-300 mt-1">{formatBytes(pdf.size)}</p>
        </div>
      </div>
    </a>
  );
};

export default PdfCard;
