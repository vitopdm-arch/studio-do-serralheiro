import React from 'react';
import { Section } from '../types';
import { LockIcon, WrenchIcon, BookOpenIcon, QuestionMarkCircleIcon, UserShieldIcon } from './icons';

interface HeaderProps {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
  isAdmin: boolean;
  onLoginClick: () => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeSection, setActiveSection, isAdmin, onLoginClick, onLogout }) => {
  const navItemClass = (section: Section) => 
    `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
      activeSection === section && !isAdmin ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    }`;

  return (
    <header className="bg-gray-800 shadow-lg sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 text-white flex items-center gap-2">
              <LockIcon />
              <span className="font-bold text-xl">Studio do Serralheiro</span>
            </div>
            {!isAdmin && (
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                  <button onClick={() => setActiveSection(Section.Gallery)} className={navItemClass(Section.Gallery)}>
                    <BookOpenIcon />
                    Catálogos
                  </button>
                  <button onClick={() => setActiveSection(Section.Tools)} className={navItemClass(Section.Tools)}>
                    <WrenchIcon />
                    Ferramentas
                  </button>
                  <button onClick={() => setActiveSection(Section.Doubts)} className={navItemClass(Section.Doubts)}>
                    <QuestionMarkCircleIcon />
                    Dúvidas
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="hidden md:block">
            <button
              onClick={isAdmin ? onLogout : onLoginClick}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                isAdmin ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <UserShieldIcon />
              {isAdmin ? 'Sair do Modo Admin' : 'Acesso Proprietário'}
            </button>
          </div>
          <div className="md:hidden">
             {/* Mobile menu could be implemented here */}
          </div>
        </div>
        {!isAdmin && (
          <div className="md:hidden py-2 flex justify-center space-x-2">
            <button onClick={() => setActiveSection(Section.Gallery)} className={navItemClass(Section.Gallery)}>
              <BookOpenIcon />
            </button>
            <button onClick={() => setActiveSection(Section.Tools)} className={navItemClass(Section.Tools)}>
              <WrenchIcon />
            </button>
            <button onClick={() => setActiveSection(Section.Doubts)} className={navItemClass(Section.Doubts)}>
              <QuestionMarkCircleIcon />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;