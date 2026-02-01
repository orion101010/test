import { useState, useEffect, useCallback } from 'react';
import { Confession, VoteType } from '../types';

interface JuicioPageProps {
  getRandomConfession: () => Confession | null;
  vote: (id: string, type: VoteType) => void;
}

export function JuicioPage({ getRandomConfession, vote }: JuicioPageProps) {
  const [currentConfession, setCurrentConfession] = useState<Confession | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [lastVote, setLastVote] = useState<VoteType | null>(null);
  const [flashEffect, setFlashEffect] = useState<VoteType | null>(null);
  const [votedConfession, setVotedConfession] = useState<Confession | null>(null);

  const loadNextConfession = useCallback(() => {
    setIsAnimating(true);
    setShowResult(false);
    setLastVote(null);
    
    setTimeout(() => {
      const confession = getRandomConfession();
      setCurrentConfession(confession);
      setIsAnimating(false);
    }, 400);
  }, [getRandomConfession]);

  useEffect(() => {
    loadNextConfession();
  }, []);

  const handleVote = (type: VoteType) => {
    if (!currentConfession || isAnimating) return;

    // Guardar la confesión actual con el voto actualizado
    const updatedConfession = {
      ...currentConfession,
      votosPerdon: type === 'absolver' ? currentConfession.votosPerdon + 1 : currentConfession.votosPerdon,
      votosCondena: type === 'condenar' ? currentConfession.votosCondena + 1 : currentConfession.votosCondena
    };
    
    setVotedConfession(updatedConfession);
    vote(currentConfession.id, type);
    setLastVote(type);
    setFlashEffect(type);
    setShowResult(true);

    setTimeout(() => setFlashEffect(null), 500);
    
    // Cargar siguiente después de mostrar resultado
    setTimeout(() => {
      loadNextConfession();
    }, 2500);
  };

  const getCondemnPercentage = () => {
    if (!votedConfession) return 0;
    const total = votedConfession.votosPerdon + votedConfession.votosCondena;
    if (total === 0) return 0;
    return Math.round((votedConfession.votosCondena / total) * 100);
  };

  const getAbsolvePercentage = () => {
    if (!votedConfession) return 0;
    const total = votedConfession.votosPerdon + votedConfession.votosCondena;
    if (total === 0) return 0;
    return Math.round((votedConfession.votosPerdon / total) * 100);
  };

  if (!currentConfession && !isAnimating) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black bg-particles pt-20">
        <div className="text-center px-4">
          <div className="font-cinzel text-2xl text-white/40 mb-4">
            No hay confesiones pendientes
          </div>
          <p className="text-white/30 font-inter">
            Has juzgado todas las almas. Vuelve pronto.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`min-h-screen flex flex-col items-center justify-center bg-black bg-particles pt-20 pb-10 px-4 transition-all duration-500 ${
        flashEffect === 'condenar' ? 'animate-condemn' : ''
      } ${flashEffect === 'absolver' ? 'animate-absolve' : ''}`}
    >
      {/* Decoración superior */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 font-cinzel text-[#C9A227]/30 text-xs tracking-[0.5em] uppercase">
        Caso Nº {currentConfession?.id.slice(-6).toUpperCase()}
      </div>

      {/* Contenedor principal */}
      <div className="max-w-2xl w-full">
        {/* La confesión */}
        <div 
          className={`relative mb-12 transition-all duration-500 ${
            isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          {/* Comillas decorativas */}
          <span className="absolute -top-8 -left-2 text-6xl text-[#C9A227]/20 font-playfair">"</span>
          
          <p className="font-playfair text-2xl md:text-3xl lg:text-4xl text-white leading-relaxed text-center italic px-8">
            {currentConfession?.textoSecreto}
          </p>
          
          <span className="absolute -bottom-12 -right-2 text-6xl text-[#C9A227]/20 font-playfair rotate-180">"</span>
        </div>

        {/* Resultado del voto */}
        {showResult && votedConfession && (
          <div className="mb-8 animate-fade-in">
            <div className="flex justify-center gap-8 mb-4">
              <div className="text-center">
                <div className={`font-cinzel text-3xl ${lastVote === 'absolver' ? 'text-[#C9A227]' : 'text-white/40'}`}>
                  {getAbsolvePercentage()}%
                </div>
                <div className="text-white/40 text-sm font-inter uppercase tracking-wider">Absueltos</div>
              </div>
              <div className="w-px bg-white/20"></div>
              <div className="text-center">
                <div className={`font-cinzel text-3xl ${lastVote === 'condenar' ? 'text-[#8B0000]' : 'text-white/40'}`}>
                  {getCondemnPercentage()}%
                </div>
                <div className="text-white/40 text-sm font-inter uppercase tracking-wider">Condenados</div>
              </div>
            </div>
            
            {/* Barra de progreso */}
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#C9A227] to-[#8B0000] transition-all duration-500"
                style={{ width: `${getCondemnPercentage()}%`, marginLeft: `${getAbsolvePercentage()}%` }}
              ></div>
            </div>
            
            <p className="text-center text-white/30 text-sm mt-4 font-inter">
              Cargando siguiente confesión...
            </p>
          </div>
        )}

        {/* Botones de votación */}
        {!showResult && (
          <div 
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-500 ${
              isAnimating ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <button
              onClick={() => handleVote('absolver')}
              disabled={isAnimating}
              className="btn-absolve w-full sm:w-auto px-12 py-4 border-2 border-white/30 bg-transparent text-white font-inter font-medium uppercase tracking-widest text-sm rounded-none hover:border-[#C9A227] hover:text-[#C9A227] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              ✦ Absolver ✦
            </button>
            
            <button
              onClick={() => handleVote('condenar')}
              disabled={isAnimating}
              className="btn-condemn w-full sm:w-auto px-12 py-4 border-2 border-[#8B0000] bg-[#8B0000]/20 text-[#DC143C] font-inter font-medium uppercase tracking-widest text-sm rounded-none hover:bg-[#8B0000] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              ✝ Condenar ✝
            </button>
          </div>
        )}
      </div>

      {/* Decoración inferior */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 text-white/10">
        <div className="w-16 h-px bg-white/10"></div>
        <span className="font-cinzel text-xs tracking-widest">VERITAS</span>
        <div className="w-16 h-px bg-white/10"></div>
      </div>
    </div>
  );
}
