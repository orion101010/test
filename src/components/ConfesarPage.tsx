import { useState } from 'react';
import { Confession } from '../types';

interface ConfesarPageProps {
  addConfession: (texto: string) => Confession;
  onConfessionCreated: (confession: Confession) => void;
}

export function ConfesarPage({ addConfession, onConfessionCreated }: ConfesarPageProps) {
  const [texto, setTexto] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [charCount, setCharCount] = useState(0);

  const maxChars = 500;

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (value.length <= maxChars) {
      setTexto(value);
      setCharCount(value.length);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (texto.trim().length < 10) return;

    setIsSubmitting(true);
    
    // Simular un pequeño delay para efecto dramático
    setTimeout(() => {
      const newConfession = addConfession(texto.trim());
      onConfessionCreated(newConfession);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black bg-particles pt-20 pb-10 px-4">
      {/* Título */}
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="font-cinzel text-3xl md:text-4xl text-white mb-4 tracking-wider">
          CONFESIONARIO
        </h1>
        <p className="font-playfair text-white/50 italic text-lg">
          Libera tu alma del peso de la culpa
        </p>
      </div>

      {/* Formulario */}
      <form 
        onSubmit={handleSubmit}
        className="w-full max-w-2xl animate-fade-in"
        style={{ animationDelay: '0.2s' }}
      >
        <div className="relative mb-6">
          {/* Decoración */}
          <div className="absolute -top-4 left-4 text-[#C9A227]/30 font-cinzel text-xs tracking-widest">
            TU SECRETO
          </div>
          
          <textarea
            value={texto}
            onChange={handleTextChange}
            placeholder="Escribe aquí tu confesión más oscura..."
            className="w-full h-64 bg-black border border-white/20 text-white font-playfair text-lg p-6 resize-none placeholder:text-white/20 placeholder:italic focus:border-[#C9A227] transition-all duration-300"
            disabled={isSubmitting}
          />
          
          {/* Contador de caracteres */}
          <div className="absolute bottom-4 right-4 text-white/30 font-inter text-sm">
            {charCount}/{maxChars}
          </div>
        </div>

        {/* Mensaje de mínimo */}
        {texto.length > 0 && texto.length < 10 && (
          <p className="text-[#8B0000] text-sm mb-4 font-inter">
            Tu confesión debe tener al menos 10 caracteres
          </p>
        )}

        {/* Aviso de anonimato */}
        <div className="flex items-center gap-3 mb-8 p-4 border border-white/10 bg-white/5">
          <div className="text-[#C9A227] text-2xl">⚖</div>
          <p className="text-white/40 text-sm font-inter">
            Tu confesión es <span className="text-white/60">completamente anónima</span>. 
            Será juzgada por la comunidad sin revelar tu identidad.
          </p>
        </div>

        {/* Botón de envío */}
        <button
          type="submit"
          disabled={texto.trim().length < 10 || isSubmitting}
          className={`w-full py-5 font-inter font-medium uppercase tracking-widest text-sm transition-all duration-500 ${
            isSubmitting 
              ? 'bg-[#C9A227]/20 text-[#C9A227]/50 cursor-wait'
              : texto.trim().length >= 10
                ? 'bg-transparent border-2 border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227] hover:text-black animate-pulse-glow'
                : 'bg-white/5 text-white/30 cursor-not-allowed border-2 border-white/10'
          }`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-3">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
              </svg>
              Enviando al Juicio...
            </span>
          ) : (
            '⟁ Enviar al Juicio ⟁'
          )}
        </button>
      </form>

      {/* Decoración inferior */}
      <div className="mt-16 text-center text-white/20 font-playfair italic text-sm">
        "La verdad os hará libres"
      </div>
    </div>
  );
}
