
import React from 'react';
import { Tool } from '../types';
import ToolCard from './ToolCard';
import { WrenchIcon } from './icons';

interface ToolsSectionProps {
  tools: Tool[];
}

const ToolsSection: React.FC<ToolsSectionProps> = ({ tools }) => {
  if (tools.length === 0) {
    return (
      <div className="text-center py-20">
        <WrenchIcon className="mx-auto h-12 w-12 text-gray-500" />
        <h2 className="mt-2 text-xl font-semibold text-gray-400">Nenhuma Ferramenta Adicional</h2>
        <p className="mt-1 text-sm text-gray-500">
          O proprietário ainda não adicionou nenhuma ferramenta.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-400">Ferramentas Adicionais</h1>
      <div className="space-y-4 max-w-4xl mx-auto">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  );
};

export default ToolsSection;
