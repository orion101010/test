import { Confession, Page } from '../types';

interface ResultadoPageProps {
  confession: Confession;
  onNavigate: (page: Page) => void;
}

export function ResultadoPage({ confession, onNavigate }: ResultadoPageProps) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(confession.codigoSeguimiento);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black bg-particles pt-20 pb-10 px-4">
      {/* Icono de éxito */}
      <div className="mb-8 animate-float">
        <div className="w-24 h-24 rounded-full border-2 border-[#C9A227] flex items-center justify-center">
          <span className="text-4xl text-[#C9A227]">✓</span>
        </div>
      </div>

      {/* Mensaje principal */}
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="font-cinzel text-3xl md:text-4xl text-white mb-4 tracking-wider">
          CONFESIÓN RECIBIDA
        </h1>
        <p className="font-playfair text-white/50 italic text-lg max-w-md mx-auto">
          Tu secreto ha sido enviado al tribunal de las almas. Pronto será juzgado.
        </p>
      </div>

      {/* Código de seguimiento */}
      <div 
        className="w-full max-w-md mb-8 animate-fade-in"
        style={{ animationDelay: '0.3s' }}
      >
        <div className="text-center mb-4">
          <p className="text-white/40 font-inter text-sm uppercase tracking-widest mb-2">
            Tu código de seguimiento
          </p>
        </div>
        
        <div className="relative group">
          <div className="bg-black border-2 border-[#C9A227]/50 p-6 text-center">
            <span className="font-cinzel text-2xl md:text-3xl text-[#C9A227] tracking-widest">
              {confession.codigoSeguimiento}
            </span>
          </div>
          
          <button
            onClick={copyToClipboard}
            className="absolute top-1/2 right-4 -translate-y-1/2 text-white/30 hover:text-[#C9A227] transition-colors p-2"
            title="Copiar código"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
        
        <p className="text-center text-white/30 text-sm mt-4 font-inter">
          Guarda este código para consultar tu veredicto más tarde
        </p>
      </div>

      {/* Vista previa de la confesión */}
      <div 
        className="w-full max-w-md mb-12 animate-fade-in"
        style={{ animationDelay: '0.5s' }}
      >
        <div className="border border-white/10 p-6 bg-white/5">
          <p className="text-white/40 font-inter text-xs uppercase tracking-widest mb-3">
            Tu confesión
          </p>
          <p className="font-playfair text-white/70 italic leading-relaxed">
            "{confession.textoSecreto}"
          </p>
        </div>
      </div>

      {/* Botones de acción */}
      <div 
        className="flex flex-col sm:flex-row gap-4 w-full max-w-md animate-fade-in"
        style={{ animationDelay: '0.7s' }}
      >
        <button
          onClick={() => onNavigate('juicio')}
          className="flex-1 py-4 border-2 border-white/30 text-white font-inter font-medium uppercase tracking-widest text-sm hover:border-[#C9A227] hover:text-[#C9A227] transition-all duration-300"
        >
          Juzgar Otros
        </button>
        
        <button
          onClick={() => onNavigate('confesar')}
          className="flex-1 py-4 bg-[#C9A227]/10 border-2 border-[#C9A227] text-[#C9A227] font-inter font-medium uppercase tracking-widest text-sm hover:bg-[#C9A227] hover:text-black transition-all duration-300"
        >
          Nueva Confesión
        </button>
      </div>

      {/* Decoración */}
      <div className="mt-16 text-center">
        <div className="flex items-center justify-center gap-4 text-white/10">
          <div className="w-8 h-px bg-white/10"></div>
          <span className="font-cinzel text-xs tracking-widest">MEMENTO MORI</span>
          <div className="w-8 h-px bg-white/10"></div>
        </div>
      </div>
    </div>
  );
}
