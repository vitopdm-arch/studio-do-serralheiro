// Fix: Implemented the AdminPanel component with forms for managing PDFs and tools.
import React, { useState } from 'react';
import { PdfFile, Tool } from '../types';
import { PlusCircleIcon, TrashIcon, BookOpenIcon, WrenchIcon } from './icons';

interface AdminPanelProps {
  pdfs: PdfFile[];
  tools: Tool[];
  onAddPdf: (name: string, url: string, coverUrl: string, size: number) => void;
  onDeletePdf: (id: string) => void;
  onAddTool: (name: string, description: string, link: string) => void;
  onDeleteTool: (id: string) => void;
}

const inputBaseClasses = "block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm";

const AdminPanel: React.FC<AdminPanelProps> = ({ pdfs, tools, onAddPdf, onDeletePdf, onAddTool, onDeleteTool }) => {
  const [pdfName, setPdfName] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');
  const [pdfCoverUrl, setPdfCoverUrl] = useState('');
  const [pdfSize, setPdfSize] = useState('');

  const [toolName, setToolName] = useState('');
  const [toolDesc, setToolDesc] = useState('');
  const [toolLink, setToolLink] = useState('');
  
  const handleAddPdf = (e: React.FormEvent) => {
    e.preventDefault();
    if(pdfName && pdfUrl && pdfCoverUrl && pdfSize) {
      onAddPdf(pdfName, pdfUrl, pdfCoverUrl, parseInt(pdfSize, 10));
      setPdfName('');
      setPdfUrl('');
      setPdfCoverUrl('');
      setPdfSize('');
    }
  };
  
  const handleAddTool = (e: React.FormEvent) => {
    e.preventDefault();
    if(toolName && toolDesc && toolLink) {
      onAddTool(toolName, toolDesc, toolLink);
      setToolName('');
      setToolDesc('');
      setToolLink('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <h1 className="text-4xl font-bold text-center text-green-400">Painel do Administrador</h1>

      {/* Gerenciar Catálogos */}
      <section className="bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700">
        <h2 className="text-2xl font-bold mb-6 text-blue-400 flex items-center gap-3"><BookOpenIcon /> Gerenciar Catálogos</h2>
        
        <form onSubmit={handleAddPdf} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <input type="text" value={pdfName} onChange={e => setPdfName(e.target.value)} placeholder="Nome do PDF" className={inputBaseClasses} required />
            <input type="url" value={pdfUrl} onChange={e => setPdfUrl(e.target.value)} placeholder="URL do PDF" className={inputBaseClasses} required />
            <input type="url" value={pdfCoverUrl} onChange={e => setPdfCoverUrl(e.target.value)} placeholder="URL da Capa (Imagem)" className={inputBaseClasses} required />
            <input type="number" value={pdfSize} onChange={e => setPdfSize(e.target.value)} placeholder="Tamanho (bytes)" className={inputBaseClasses} required />
            <button type="submit" className="md:col-span-2 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-gray-800 transition-colors items-center gap-2">
                <PlusCircleIcon /> Adicionar Catálogo
            </button>
        </form>

        <div className="space-y-3">
          {pdfs.map(pdf => (
            <div key={pdf.id} className="flex items-center justify-between bg-gray-700 p-3 rounded-md">
              <p className="text-white truncate pr-4">{pdf.name}</p>
              <button onClick={() => onDeletePdf(pdf.id)} className="flex-shrink-0 p-2 rounded-md bg-red-600 text-white hover:bg-red-700 transition-colors"><TrashIcon className="w-5 h-5"/></button>
            </div>
          ))}
        </div>
      </section>

      {/* Gerenciar Ferramentas */}
      <section className="bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700">
        <h2 className="text-2xl font-bold mb-6 text-blue-400 flex items-center gap-3"><WrenchIcon /> Gerenciar Ferramentas</h2>
        
        <form onSubmit={handleAddTool} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <input type="text" value={toolName} onChange={e => setToolName(e.target.value)} placeholder="Nome da Ferramenta" className={inputBaseClasses} required />
            <input type="text" value={toolLink} onChange={e => setToolLink(e.target.value)} placeholder="Link da Ferramenta" className={inputBaseClasses} required />
            <textarea value={toolDesc} onChange={e => setToolDesc(e.target.value)} placeholder="Descrição" className={`${inputBaseClasses} md:col-span-2`} rows={3} required />
            <button type="submit" className="md:col-span-2 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-gray-800 transition-colors items-center gap-2">
                <PlusCircleIcon /> Adicionar Ferramenta
            </button>
        </form>

        <div className="space-y-3">
          {tools.map(tool => (
            <div key={tool.id} className="flex items-center justify-between bg-gray-700 p-3 rounded-md">
              <p className="text-white truncate pr-4">{tool.name}</p>
              <button onClick={() => onDeleteTool(tool.id)} className="flex-shrink-0 p-2 rounded-md bg-red-600 text-white hover:bg-red-700 transition-colors"><TrashIcon className="w-5 h-5"/></button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminPanel;
