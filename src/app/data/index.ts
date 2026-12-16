import { AULAS_GESTAO } from './aulas-gestao';
import { AULAS_REGRAS } from './aulas-regras';
import { AULAS_TRANSICAO } from './aulas-transicao';
import { Area, Aula } from './types';

export const AREAS: Area[] = [
  { id: 'transicao', nome: 'As duas transições' },
  { id: 'regras', nome: 'Regras do IBS e da CBS' },
  { id: 'gestao', nome: 'Comitê Gestor e fundos' },
];

export const AULAS: Aula[] = [...AULAS_TRANSICAO, ...AULAS_REGRAS, ...AULAS_GESTAO];
export const AULA = new Map(AULAS.map((a) => [a.id, a]));
export { QUESTOES, QUESTAO } from './questoes';
export * from './types';
