import { Type } from '@angular/core';
import { LabDireito, LabFndr, LabIdentidade, LabTarefas, LabVotacao } from './gestao';
import { LabQuadro } from './quadro';
import { LabCadeia, LabCompras, LabDestino, LabPessoal, LabRegimes, LabRegressivo } from './regras';
import { LabCompensa, LabCota, LabFederativa, LabLinha } from './transicao';

export interface Lab {
  id: string;
  aula: string;
  icone: string;
  titulo: string;
  faca: string;
  observe: string;
  comp: Type<unknown>;
  nova?: boolean;
}

export const LABS: Lab[] = [
  { id: 'quadro', aula: 'quadro', icone: '🖍️', titulo: 'O quadro, rabisco por rabisco', faca: 'Avance ou aperte Reproduzir.', observe: 'O trecho ampliado e o que significa cada marca.', comp: LabQuadro, nova: true },
  { id: 'compensa', aula: 'teste2026', icone: '🧾', titulo: 'Para onde vai o que foi pago em 2026', faca: 'Mexa nos valores e ligue a dispensa.', observe: 'A ordem: PIS/Cofins, outro federal, ressarcimento.', comp: LabCompensa },
  { id: 'linha', aula: 'cronograma', icone: '🗓️', titulo: 'Linha do tempo dos tributos', faca: 'Arraste o ano ou aperte Reproduzir.', observe: 'Quem some em 2027 e como o ICMS desce.', comp: LabLinha },
  { id: 'federativa', aula: 'federativa', icone: '💰', titulo: 'R$ 100 de IBS, ano a ano', faca: 'Arraste de 2029 a 2078.', observe: 'O salto para 90 em 2033 e a descida lenta.', comp: LabFederativa },
  { id: 'cota', aula: 'federativa', icone: '🏙️', titulo: 'Os 25% dos Municípios', faca: 'Mude os três indicadores.', observe: 'Quanto a população pesa mais que o resto.', comp: LabCota },
  { id: 'regressivo', aula: 'principios', icone: '🛒', titulo: 'O mesmo arroz, pesos diferentes', faca: 'Mude as rendas.', observe: 'Os reais são iguais; o percentual não.', comp: LabRegressivo },
  { id: 'compras', aula: 'compras', icone: '🏛️', titulo: 'Quem comprou fica com tudo', faca: 'Troque o comprador.', observe: 'Quais barras zeram, e o caso da empresa pública.', comp: LabCompras },
  { id: 'destino', aula: 'ibs', icone: '📍', titulo: 'A alíquota é a do destino', faca: 'Troque origem e destino.', observe: 'Só um dos dois muda a nota.', comp: LabDestino },
  { id: 'regimes', aula: 'ibs', icone: '🗂️', titulo: 'Específico, diferenciado ou favorecido?', faca: 'Arraste cada ficha.', observe: 'Simples Nacional é favorecido.', comp: LabRegimes },
  { id: 'pessoal', aula: 'credito', icone: '💍', titulo: 'Dá crédito ou é uso pessoal?', faca: 'Arraste cada compra.', observe: 'Uso e consumo da empresa dá crédito.', comp: LabPessoal },
  { id: 'cadeia', aula: 'credito', icone: '🔗', titulo: 'A cadeia de créditos', faca: 'Faça a indústria não recolher e depois ligue o RAD.', observe: 'Quem perde o crédito e como recupera.', comp: LabCadeia },
  { id: 'tarefas', aula: 'comite', icone: '🧩', titulo: 'Comitê Gestor ou cada ente?', faca: 'Arraste cada tarefa.', observe: 'Fiscalizar nunca é do Comitê.', comp: LabTarefas },
  { id: 'votacao', aula: 'conselho', icone: '🗳️', titulo: 'A votação passa?', faca: 'Mexa nos três controles.', observe: '50% de população não basta: tem de ser mais.', comp: LabVotacao },
  { id: 'identidade', aula: 'identidade', icone: '👯', titulo: 'Igual ou pode ser diferente?', faca: 'Arraste cada item.', observe: 'Alíquota e cobrança ficam fora do espelho.', comp: LabIdentidade },
  { id: 'fndr', aula: 'fndr', icone: '⚖️', titulo: 'O peso de cada critério do FNDR', faca: 'Mexa nos dois controles.', observe: 'FPE pesa 70%.', comp: LabFndr },
  { id: 'direito', aula: 'compensacao', icone: '🤝', titulo: 'Essa empresa será compensada?', faca: 'Ligue e desligue as condições.', observe: 'Falhou uma, caiu o direito.', comp: LabDireito },
];

export const LAB = new Map(LABS.map((l) => [l.id, l]));
