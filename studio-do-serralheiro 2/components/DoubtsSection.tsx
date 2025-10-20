
import React, { useState } from 'react';
import { ChatBubbleLeftRightIcon } from './icons';

const DoubtsSection: React.FC = () => {
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      alert('Por favor, preencha seu nome e comentário.');
      return;
    }
    alert(`Obrigado pelo seu comentário, ${name}! Sua mensagem foi recebida.`);
    setName('');
    setComment('');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center">
        <ChatBubbleLeftRightIcon className="mx-auto h-12 w-12 text-blue-400" />
        <h1 className="text-3xl font-bold mt-4 text-blue-400">Área de Dúvidas</h1>
        <p className="mt-2 text-lg text-gray-300">Tem alguma pergunta ou sugestão? Deixe seu comentário abaixo.</p>
      </div>
      <form onSubmit={handleSubmit} className="mt-8 bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700">
        <div className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300">
              Seu Nome
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="João da Silva"
              required
            />
          </div>
          <div>
            <label htmlFor="comment" className="block text-sm font-medium text-gray-300">
              Seu Comentário
            </label>
            <textarea
              id="comment"
              rows={5}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Gostaria de saber mais sobre..."
              required
            ></textarea>
          </div>
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-gray-800 transition-colors"
            >
              Enviar Comentário
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default DoubtsSection;
