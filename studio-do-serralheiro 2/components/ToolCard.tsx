
import React from 'react';
import { Tool } from '../types';
import { LinkIcon } from './icons';

interface ToolCardProps {
  tool: Tool;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-md border border-gray-700 hover:border-blue-500 transition-colors duration-200">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-blue-400">{tool.name}</h3>
          <p className="text-gray-300 mt-2">{tool.description}</p>
        </div>
        <a
          href={tool.link}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-4 flex-shrink-0 inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
        >
          <LinkIcon />
          Acessar
        </a>
      </div>
    </div>
  );
};

export default ToolCard;
