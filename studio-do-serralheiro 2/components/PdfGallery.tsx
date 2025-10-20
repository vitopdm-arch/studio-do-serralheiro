import React from 'react';
import { PdfFile } from '../types';
import PdfCard from './PdfCard';
import { BookOpenIcon } from './icons';

interface PdfGalleryProps {
  pdfs: PdfFile[];
}

const PdfGallery: React.FC<PdfGalleryProps> = ({ pdfs }) => {
  if (pdfs.length === 0) {
    return (
      <div className="text-center py-20">
        <BookOpenIcon className="mx-auto h-12 w-12 text-gray-500" />
        <h2 className="mt-2 text-xl font-semibold text-gray-400">Nenhum Catálogo Adicionado</h2>
        <p className="mt-1 text-sm text-gray-500">
          O proprietário ainda não enviou nenhum catálogo em PDF.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="text-center mb-10">
        <h2 className="text-xl font-semibold text-teal-400">
          Você terá acesso a todos os futuros lançamentos de graça.
        </h2>
        <p className="mt-2 text-gray-300">
          Clique nas imagens abaixo e confira o projeto completo.
        </p>
      </div>

      <h1 className="text-3xl font-bold mb-6 text-center text-blue-400">Nossos Catálogos</h1>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-6">
        {pdfs.map((pdf) => (
          <PdfCard key={pdf.id} pdf={pdf} />
        ))}
      </div>
    </div>
  );
};

export default PdfGallery;
