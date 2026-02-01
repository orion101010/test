export interface Confession {
  id: string;
  textoSecreto: string;
  votosPerdon: number;
  votosCondena: number;
  fecha: string;
  codigoSeguimiento: string;
}

export type Page = 'juicio' | 'confesar' | 'seguimiento' | 'resultado';

export type VoteType = 'absolver' | 'condenar';
