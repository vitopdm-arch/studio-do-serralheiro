
import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-800 mt-12">
            <div className="container mx-auto py-4 px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm">
                <p>&copy; {new Date().getFullYear()} Studio do Serralheiro. Todos os direitos reservados.</p>
            </div>
        </footer>
    );
};
