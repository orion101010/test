import { useState, useEffect, useCallback } from 'react';
import { Confession } from '../types';
import { initialConfessions, generateId, generateTrackingCode } from '../data/seedData';

const STORAGE_KEY = 'purgatorio_confessions';
const VOTED_KEY = 'purgatorio_voted';

export function useConfessions() {
  const [confessions, setConfessions] = useState<Confession[]>([]);
  const [votedIds, setVotedIds] = useState<Set<string>>(new Set());

  // Cargar confesiones del localStorage o usar datos iniciales
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setConfessions(JSON.parse(stored));
    } else {
      setConfessions(initialConfessions);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialConfessions));
    }

    const votedStored = localStorage.getItem(VOTED_KEY);
    if (votedStored) {
      setVotedIds(new Set(JSON.parse(votedStored)));
    }
  }, []);

  // Guardar en localStorage cuando cambien las confesiones
  useEffect(() => {
    if (confessions.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(confessions));
    }
  }, [confessions]);

  // Guardar IDs votados
  useEffect(() => {
    localStorage.setItem(VOTED_KEY, JSON.stringify([...votedIds]));
  }, [votedIds]);

  const getRandomConfession = useCallback((): Confession | null => {
    const unvoted = confessions.filter(c => !votedIds.has(c.id));
    if (unvoted.length === 0) {
      // Si ya votó en todas, permitir votar de nuevo
      if (confessions.length > 0) {
        return confessions[Math.floor(Math.random() * confessions.length)];
      }
      return null;
    }
    return unvoted[Math.floor(Math.random() * unvoted.length)];
  }, [confessions, votedIds]);

  const vote = useCallback((id: string, type: 'absolver' | 'condenar') => {
    setConfessions(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          votosPerdon: type === 'absolver' ? c.votosPerdon + 1 : c.votosPerdon,
          votosCondena: type === 'condenar' ? c.votosCondena + 1 : c.votosCondena
        };
      }
      return c;
    }));
    setVotedIds(prev => new Set([...prev, id]));
  }, []);

  const addConfession = useCallback((texto: string): Confession => {
    const newConfession: Confession = {
      id: generateId(),
      textoSecreto: texto,
      votosPerdon: 0,
      votosCondena: 0,
      fecha: new Date().toISOString(),
      codigoSeguimiento: generateTrackingCode()
    };
    setConfessions(prev => [...prev, newConfession]);
    return newConfession;
  }, []);

  const findByTrackingCode = useCallback((code: string): Confession | null => {
    return confessions.find(c => 
      c.codigoSeguimiento.toLowerCase() === code.toLowerCase()
    ) || null;
  }, [confessions]);

  return {
    confessions,
    getRandomConfession,
    vote,
    addConfession,
    findByTrackingCode,
    votedIds
  };
}
