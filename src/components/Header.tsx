import { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <button 
          onClick={() => onNavigate('juicio')}
          className="font-cinzel text-xl md:text-2xl tracking-widest text-white hover:text-[#C9A227] transition-colors"
        >
          EL PURGATORIO
        </button>
        
        <nav className="flex gap-4 md:gap-8">
          <button
            onClick={() => onNavigate('juicio')}
            className={`font-inter text-sm tracking-wide transition-all ${
              currentPage === 'juicio' 
                ? 'text-[#C9A227]' 
                : 'text-white/60 hover:text-white'
            }`}
          >
            JUZGAR
          </button>
          <button
            onClick={() => onNavigate('confesar')}
            className={`font-inter text-sm tracking-wide transition-all ${
              currentPage === 'confesar' 
                ? 'text-[#C9A227]' 
                : 'text-white/60 hover:text-white'
            }`}
          >
            CONFESAR
          </button>
          <button
            onClick={() => onNavigate('seguimiento')}
            className={`font-inter text-sm tracking-wide transition-all ${
              currentPage === 'seguimiento' 
                ? 'text-[#C9A227]' 
                : 'text-white/60 hover:text-white'
            }`}
          >
            MI VEREDICTO
          </button>
        </nav>
      </div>
    </header>
  );
}
