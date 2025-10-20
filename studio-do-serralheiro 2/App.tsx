// Fix: Implemented the main App component with state management and component rendering logic.
import React, { useState } from 'react';
import Header from './components/Header';
import PdfGallery from './components/PdfGallery';
import ToolsSection from './components/ToolsSection';
import DoubtsSection from './components/DoubtsSection';
import AdminPanel from './components/AdminPanel';
import { Footer } from './components/Footer';
import LoginModal from './components/LoginModal';
import FeedbackToast from './components/FeedbackToast';
import { Section, PdfFile, Tool, ToastMessage } from './types';

// Mock Data
const initialPdfs: PdfFile[] = [
  { id: '1', name: 'Catálogo de Perfis 2024', url: '#', coverUrl: 'https://placehold.co/400x565/2d3748/e2e8f0?text=Capa+PDF', size: 5242880 },
  { id: '2', name: 'Guia de Acessórios', url: '#', coverUrl: 'https://placehold.co/400x565/2d3748/e2e8f0?text=Capa+PDF', size: 2097152 },
  { id: '3', name: 'Portas de Alumínio', url: '#', coverUrl: 'https://placehold.co/400x565/2d3748/e2e8f0?text=Capa+PDF', size: 8388608 },
  { id: '4', name: 'Manual Técnico Completo', url: '#', coverUrl: 'https://placehold.co/400x565/2d3748/e2e8f0?text=Capa+PDF', size: 15728640 },
];

const initialTools: Tool[] = [
  { id: '1', name: 'Calculadora de Peso de Materiais', description: 'Calcule o peso de diferentes perfis e materiais para o seu projeto.', link: '#' },
  { id: '2', name: 'Gerador de Orçamentos Online', description: 'Crie orçamentos detalhados e profissionais para seus clientes em minutos.', link: '#' },
];

function App() {
  const [activeSection, setActiveSection] = useState<Section>(Section.Gallery);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const [pdfs, setPdfs] = useState<PdfFile[]>(initialPdfs);
  const [tools, setTools] = useState<Tool[]>(initialTools);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'success' | 'error', message: string) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, message }]);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };
  
  const handleLogin = (email: string, pass: string) => {
    if (email === 'vitopdm@gmail.com' && pass === '94122065Pg@') {
      setIsAdmin(true);
      setIsLoginOpen(false);
      addToast('success', 'Login bem-sucedido! Bem-vindo, Proprietário.');
    } else {
      addToast('error', 'Credenciais inválidas. Tente novamente.');
    }
  };
  
  const handleLogout = () => {
    setIsAdmin(false);
    setActiveSection(Section.Gallery);
    addToast('success', 'Você saiu do modo de administrador.');
  };
  
  // Admin functions
  const handleAddPdf = (name: string, url: string, coverUrl: string, size: number) => {
    const newPdf: PdfFile = { id: Date.now().toString(), name, url, coverUrl, size };
    setPdfs(prev => [newPdf, ...prev]);
    addToast('success', `Catálogo "${name}" adicionado.`);
  };

  const handleDeletePdf = (id: string) => {
    setPdfs(prev => prev.filter(pdf => pdf.id !== id));
    addToast('success', 'Catálogo removido com sucesso.');
  };
  
  const handleAddTool = (name: string, description: string, link: string) => {
    const newTool: Tool = { id: Date.now().toString(), name, description, link };
    setTools(prev => [newTool, ...prev]);
    addToast('success', `Ferramenta "${name}" adicionada.`);
  };

  const handleDeleteTool = (id: string) => {
    setTools(prev => prev.filter(tool => tool.id !== id));
    addToast('success', 'Ferramenta removida com sucesso.');
  };
  
  const renderSection = () => {
    if (isAdmin) {
      return <AdminPanel 
        pdfs={pdfs} 
        tools={tools} 
        onAddPdf={handleAddPdf}
        onDeletePdf={handleDeletePdf}
        onAddTool={handleAddTool}
        onDeleteTool={handleDeleteTool}
      />;
    }
    switch (activeSection) {
      case Section.Gallery:
        return <PdfGallery pdfs={pdfs} />;
      case Section.Tools:
        return <ToolsSection tools={tools} />;
      case Section.Doubts:
        return <DoubtsSection />;
      default:
        return <PdfGallery pdfs={pdfs} />;
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
      <Header 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        isAdmin={isAdmin}
        onLoginClick={() => setIsLoginOpen(true)}
        onLogout={handleLogout}
      />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        {renderSection()}
      </main>
      <Footer />
      
      {isLoginOpen && <LoginModal onClose={() => setIsLoginOpen(false)} onLogin={handleLogin} />}

      <div className="fixed top-5 right-5 z-50 space-y-3 w-full max-w-sm">
        {toasts.map(toast => (
          <FeedbackToast key={toast.id} toast={toast} onClose={removeToast} />
        ))}
      </div>
    </div>
  );
}

export default App;