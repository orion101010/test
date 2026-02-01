import { Confession } from '../types';

export const initialConfessions: Confession[] = [
  {
    id: '1',
    textoSecreto: 'Robo dinero de la caja de mi trabajo cada semana. Nadie lo ha notado en tres años.',
    votosPerdon: 23,
    votosCondena: 156,
    fecha: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    codigoSeguimiento: 'PURG-001-XK7'
  },
  {
    id: '2',
    textoSecreto: 'Sigo enamorado de mi ex aunque me caso mañana. No sé si estoy cometiendo el peor error de mi vida.',
    votosPerdon: 89,
    votosCondena: 67,
    fecha: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    codigoSeguimiento: 'PURG-002-M3P'
  },
  {
    id: '3',
    textoSecreto: 'Fingí la muerte de mi abuela para no ir a trabajar y me fui de vacaciones. Mi jefe me mandó flores.',
    votosPerdon: 134,
    votosCondena: 45,
    fecha: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    codigoSeguimiento: 'PURG-003-R9L'
  },
  {
    id: '4',
    textoSecreto: 'Leo los mensajes privados de mi pareja todos los días mientras duerme. Nunca he encontrado nada, pero no puedo parar.',
    votosPerdon: 34,
    votosCondena: 178,
    fecha: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    codigoSeguimiento: 'PURG-004-W2N'
  },
  {
    id: '5',
    textoSecreto: 'Hace 10 años atropellé a alguien y huí. Cada noche revivo ese momento. Nadie más lo sabe.',
    votosPerdon: 12,
    votosCondena: 289,
    fecha: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    codigoSeguimiento: 'PURG-005-T8H'
  }
];

export function generateTrackingCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = 'PURG-';
  for (let i = 0; i < 3; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  code += '-';
  for (let i = 0; i < 3; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
