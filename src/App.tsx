import { useState } from 'react';
import { Page, Confession } from './types';
import { useConfessions } from './hooks/useConfessions';
import { Header } from './components/Header';
import { JuicioPage } from './components/JuicioPage';
import { ConfesarPage } from './components/ConfesarPage';
import { ResultadoPage } from './components/ResultadoPage';
import { SeguimientoPage } from './components/SeguimientoPage';

export function App() {
  const [currentPage, setCurrentPage] = useState<Page>('juicio');
  const [lastCreatedConfession, setLastCreatedConfession] = useState<Confession | null>(null);
  
  const { 
    getRandomConfession, 
    vote, 
    addConfession, 
    findByTrackingCode 
  } = useConfessions();

  const handleConfessionCreated = (confession: Confession) => {
    setLastCreatedConfession(confession);
    setCurrentPage('resultado');
  };

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    if (page !== 'resultado') {
      setLastCreatedConfession(null);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      
      {currentPage === 'juicio' && (
        <JuicioPage 
          getRandomConfession={getRandomConfession}
          vote={vote}
        />
      )}
      
      {currentPage === 'confesar' && (
        <ConfesarPage 
          addConfession={addConfession}
          onConfessionCreated={handleConfessionCreated}
        />
      )}
      
      {currentPage === 'resultado' && lastCreatedConfession && (
        <ResultadoPage 
          confession={lastCreatedConfession}
          onNavigate={handleNavigate}
        />
      )}
      
      {currentPage === 'seguimiento' && (
        <SeguimientoPage 
          findByTrackingCode={findByTrackingCode}
        />
      )}
    </div>
  );
}
