import { useState } from 'react';
import { Confession } from '../types';

interface SeguimientoPageProps {
  findByTrackingCode: (code: string) => Confession | null;
}

export function SeguimientoPage({ findByTrackingCode }: SeguimientoPageProps) {
  const [code, setCode] = useState('');
  const [confession, setConfession] = useState<Confession | null>(null);
  const [error, setError] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim().length < 5) return;

    const found = findByTrackingCode(code.trim());
    setSearched(true);
    
    if (found) {
      setConfession(found);
      setError(false);
    } else {
      setConfession(null);
      setError(true);
    }
  };

  const getVerdict = () => {
    if (!confession) return null;
    const total = confession.votosPerdon + confession.votosCondena;
    if (total === 0) return 'pendiente';
    const condemnPercentage = (confession.votosCondena / total) * 100;
    if (condemnPercentage > 60) return 'condenado';
    if (condemnPercentage < 40) return 'absuelto';
    return 'dividido';
  };

  const getCondemnPercentage = () => {
    if (!confession) return 0;
    const total = confession.votosPerdon + confession.votosCondena;
    if (total === 0) return 0;
    return Math.round((confession.votosCondena / total) * 100);
  };

  const getAbsolvePercentage = () => {
    if (!confession) return 0;
    const total = confession.votosPerdon + confession.votosCondena;
    if (total === 0) return 0;
    return Math.round((confession.votosPerdon / total) * 100);
  };

  const getTotalVotes = () => {
    if (!confession) return 0;
    return confession.votosPerdon + confession.votosCondena;
  };

  const verdict = getVerdict();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black bg-particles pt-20 pb-10 px-4">
      {/* Título */}
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="font-cinzel text-3xl md:text-4xl text-white mb-4 tracking-wider">
          CONSULTA TU VEREDICTO
        </h1>
        <p className="font-playfair text-white/50 italic text-lg">
          Ingresa tu código de seguimiento
        </p>
      </div>

      {/* Formulario de búsqueda */}
      <form 
        onSubmit={handleSearch}
        className="w-full max-w-md mb-12 animate-fade-in"
        style={{ animationDelay: '0.2s' }}
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => {
              setCode(e.target.value.toUpperCase());
              setError(false);
              setSearched(false);
            }}
            placeholder="PURG-XXX-XXX"
            className="flex-1 bg-black border-2 border-white/20 text-white font-cinzel text-center py-4 px-4 uppercase tracking-widest placeholder:text-white/20 focus:border-[#C9A227] focus:outline-none transition-all duration-300"
          />
          <button
            type="submit"
            disabled={code.trim().length < 5}
            className="px-6 bg-[#C9A227]/10 border-2 border-[#C9A227] text-[#C9A227] font-inter font-medium uppercase tracking-widest text-sm hover:bg-[#C9A227] hover:text-black transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
        
        {error && (
          <p className="text-[#8B0000] text-sm mt-4 text-center font-inter animate-fade-in">
            Código no encontrado. Verifica e intenta de nuevo.
          </p>
        )}
      </form>

      {/* Resultado */}
      {searched && confession && (
        <div className="w-full max-w-lg animate-fade-in">
          {/* Veredicto */}
          <div className="text-center mb-8">
            {verdict === 'condenado' && (
              <>
                <div className="text-6xl mb-4">✝</div>
                <h2 className="font-cinzel text-3xl text-[#8B0000] tracking-widest mb-2">
                  CONDENADO
                </h2>
                <p className="font-playfair text-white/50 italic">
                  La comunidad ha juzgado tu confesión
                </p>
              </>
            )}
            {verdict === 'absuelto' && (
              <>
                <div className="text-6xl mb-4">✦</div>
                <h2 className="font-cinzel text-3xl text-[#C9A227] tracking-widest mb-2">
                  ABSUELTO
                </h2>
                <p className="font-playfair text-white/50 italic">
                  La comunidad te ha perdonado
                </p>
              </>
            )}
            {verdict === 'dividido' && (
              <>
                <div className="text-6xl mb-4">⚖</div>
                <h2 className="font-cinzel text-3xl text-white/60 tracking-widest mb-2">
                  VEREDICTO DIVIDIDO
                </h2>
                <p className="font-playfair text-white/50 italic">
                  La comunidad está dividida sobre tu caso
                </p>
              </>
            )}
            {verdict === 'pendiente' && (
              <>
                <div className="text-6xl mb-4 animate-float">⏳</div>
                <h2 className="font-cinzel text-3xl text-white/40 tracking-widest mb-2">
                  PENDIENTE
                </h2>
                <p className="font-playfair text-white/50 italic">
                  Tu confesión aún no ha sido juzgada
                </p>
              </>
            )}
          </div>

          {/* Estadísticas */}
          {getTotalVotes() > 0 && (
            <div className="mb-8 p-6 border border-white/10 bg-white/5">
              <div className="flex justify-between mb-4">
                <div className="text-center flex-1">
                  <div className="font-cinzel text-2xl text-[#C9A227]">
                    {getAbsolvePercentage()}%
                  </div>
                  <div className="text-white/40 text-xs font-inter uppercase tracking-wider">
                    Absueltos
                  </div>
                </div>
                <div className="w-px bg-white/20 mx-4"></div>
                <div className="text-center flex-1">
                  <div className="font-cinzel text-2xl text-[#8B0000]">
                    {getCondemnPercentage()}%
                  </div>
                  <div className="text-white/40 text-xs font-inter uppercase tracking-wider">
                    Condenados
                  </div>
                </div>
              </div>
              
              {/* Barra de progreso */}
              <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-4">
                <div className="h-full flex">
                  <div 
                    className="bg-[#C9A227] transition-all duration-500"
                    style={{ width: `${getAbsolvePercentage()}%` }}
                  ></div>
                  <div 
                    className="bg-[#8B0000] transition-all duration-500"
                    style={{ width: `${getCondemnPercentage()}%` }}
                  ></div>
                </div>
              </div>
              
              <p className="text-center text-white/30 text-sm font-inter">
                Total de votos: {getTotalVotes()}
              </p>
            </div>
          )}

          {/* La confesión */}
          <div className="p-6 border border-white/10">
            <p className="text-white/40 font-inter text-xs uppercase tracking-widest mb-3">
              Tu confesión
            </p>
            <p className="font-playfair text-white/70 italic leading-relaxed">
              "{confession.textoSecreto}"
            </p>
            <p className="text-white/20 text-xs font-inter mt-4">
              Enviada el {new Date(confession.fecha).toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </p>
          </div>
        </div>
      )}

      {/* Decoración inferior */}
      {!searched && (
        <div className="mt-16 text-center text-white/20 font-playfair italic text-sm animate-fade-in" style={{ animationDelay: '0.4s' }}>
          "El juicio de los otros es el espejo del alma"
        </div>
      )}
    </div>
  );
}
