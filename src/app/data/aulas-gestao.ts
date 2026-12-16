import { Aula } from './types';

/** 54 cadeiras do conselho superior */
function cadeiras() {
  const grupo = (x0: number, n: number, cor: string, de: number) =>
    Array.from({ length: n }, (_, i) => {
      const k = de + i;
      return `<circle cx="${x0 + (k % 9) * 16}" cy="${24 + Math.floor(k / 9) * 16}" r="6" fill="${cor}"/>`;
    }).join('');
  return `<svg viewBox="0 0 360 110" width="100%" role="img" aria-label="Conselho superior: 27 dos Estados, 14 municipais com voto igual e 13 municipais ponderados pela população" style="max-width:520px;display:block;margin:8px auto">
    ${grupo(20, 27, 'var(--g5)', 0)}${grupo(205, 14, 'var(--g2)', 0)}${grupo(205, 13, 'var(--g4)', 14)}
    <text x="84" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="var(--tinta)">27 Estados + DF</text>
    <text x="269" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="var(--tinta)">27 Municípios + DF</text>
    <text x="269" y="98" text-anchor="middle" font-size="10" fill="var(--suave)">🟢 14 voto igual · 🟡 13 por população</text>
  </svg>`;
}

export const AULAS_GESTAO: Aula[] = [
  {
    id: 'comite', num: 9, area: 'gestao', icone: '🏢', curto: 'Quem faz o quê', minutos: 9, destaque: 'Quadro que sempre cai',
    titulo: 'Comitê Gestor: o que é e o que faz',
    em30s: 'Entidade pública sob regime especial. Ele regulamenta, arrecada, distribui e julga; fiscalizar, lançar e cobrar continuam com Estados e Municípios.',
    passos: [
      { tipo: 'texto', titulo: 'O que ele é (e o que não é)', html: `
        <p><b>Entidade pública sob regime especial</b>. Não é autarquia e não é um "quarto poder": é Estados, DF e Municípios exercendo <b>juntos</b> a competência sobre o IBS. A <b>União não participa</b> (ela cuida da CBS pela Receita Federal).</p>
        <p>Com um imposto de mais de 5.000 donos, alguém precisa centralizar para arrecadar, distribuir e garantir a não cumulatividade.</p>` },
      { tipo: 'texto', titulo: 'O quadrinho', html: `
        <div class="rola"><table>
          <tr><th>Só pelo Comitê Gestor</th><th>Continua com cada ente</th></tr>
          <tr><td>Regulamento único<br>Uniformizar a interpretação<br>Arrecadar<br>Compensar<br>Distribuir<br>Contencioso administrativo</td>
          <td>Fiscalização<br>Lançamento<br>Cobrança<br>Representação administrativa<br>Representação judicial (procuradorias)</td></tr>
        </table></div>
        <p>Nas tarefas da direita, o Comitê só <b>coordena</b>. Quem fiscaliza é o auditor do Estado.</p>
        <p>Os entes podem <b>delegar ou compartilhar entre si</b> fiscalização, lançamento, cobrança e representação (muitos municípios pequenos não têm estrutura). O que é do Comitê (a coluna da esquerda) <b>não se delega</b>.</p>` },
      { tipo: 'lab', lab: 'tarefas' },
      { tipo: 'texto', titulo: 'Por que o contencioso muda', html: `
        <p>Hoje: o auditor lança ICMS, o contribuinte impugna e o processo corre <b>dentro do Estado</b>, em instâncias.</p>
        <p>No IBS: o processo corre no <b>Comitê Gestor</b> (câmaras de 1ª e 2ª instância podem funcionar nos Estados, mas são do Comitê). Por isso o processo administrativo do IBS está na <b>LC 227</b>, e não na lei de cada Estado. A CBS segue no <b>CARF</b>.</p>` },
      { tipo: 'teste', titulo: 'Assertiva extra', itens: [
        { texto: 'Cabe ao Comitê Gestor do IBS efetuar as compensações do imposto.', certo: true, porque: 'art. 156-B, II.' },
      ] },
      { tipo: 'questao', id: 'q20' },
      { tipo: 'resumo', itens: ['Entidade pública sob regime especial, sem a União.', 'Regulamenta, uniformiza, arrecada, compensa, distribui e julga.', 'Fiscalizar, lançar, cobrar e representar: dos entes, coordenados.', 'Entes podem delegar entre si; o Comitê não delega o dele.'] },
    ],
    pegadinhas: ['Dar a fiscalização ao Comitê Gestor.', 'Chamar de autarquia.', 'Incluir a União.'],
    cartoes: [
      ['Natureza jurídica do CGIBS?', 'Entidade pública sob regime especial.'],
      ['Quem fiscaliza o IBS?', 'As administrações tributárias de Estados, DF e Municípios.'],
      ['Onde é julgado o processo do IBS? E o da CBS?', 'IBS no Comitê Gestor (LC 227); CBS no CARF.'],
    ],
  },
  {
    id: 'conselho', num: 10, area: 'gestao', icone: '🗳️', curto: 'Conselho e controle', minutos: 9,
    titulo: 'Quem manda no Comitê Gestor',
    em30s: '54 cadeiras (27 + 27). Decide por maioria absoluta nos dois lados, e os Estados precisam somar mais de 50% da população. Controle externo: tribunais de contas locais.',
    passos: [
      { tipo: 'texto', titulo: 'Conselho Superior: as 54 cadeiras', html: `
        <p>É a <b>instância máxima de deliberação</b> (o nome "Conselho Superior" vem da LC 227).</p>
        ${cadeiras()}
        <p>A presidência é <b>alternada</b> entre o lado dos Estados e o dos Municípios. O presidente precisa ter notórios conhecimentos de <b>administração tributária</b>.</p>` },
      { tipo: 'lab', lab: 'votacao' },
      { tipo: 'texto', titulo: 'Independência, dinheiro e controle', html: `
        <div class="caixa analogia"><b>Independente de FATO</b><br><b>F</b>inanceira, <b>A</b>dministrativa, <b>T</b>écnica e <b>O</b>rçamentária.</div>
        <ul>
          <li>Financiado por <b>percentual do IBS</b> destinado a cada ente.</li>
          <li><b>Controle externo</b>: Estados, DF e Municípios, pelos seus <b>tribunais de contas</b>. Não é o TCU.</li>
          <li><b>Exceção do momento</b>: como a União emprestou dinheiro para instalar o Comitê, o TCU fiscaliza esse empréstimo.</li>
        </ul>` },
      { tipo: 'teste', titulo: 'Assertiva extra', itens: [
        { texto: 'O presidente do Comitê Gestor do IBS deverá ter notórios conhecimentos de economia.', certo: false, porque: 'de administração tributária (art. 156-B, § 5º).' },
      ] },
      { tipo: 'questao', id: 'q21' },
      { tipo: 'questao', id: 'q22' },
      { tipo: 'questao', id: 'q23' },
      { tipo: 'resumo', itens: ['54 = 27 + 27 (14 voto igual + 13 ponderados).', 'Maioria absoluta nos dois lados; Estados com mais de 50% da população.', 'Independência FATO.', 'Controle externo pelos tribunais de contas locais.'] },
    ],
    pegadinhas: ['Inverter 14 (voto igual) e 13 (população).', 'Qualquer quórum que não seja maioria absoluta.', 'Controle externo pelo TCU.'],
    cartoes: [
      ['Composição do Conselho Superior?', '27 dos Estados/DF + 27 dos Municípios (14 voto igual, 13 por população).'],
      ['Quórum de deliberação?', 'Maioria absoluta nos dois lados; nos Estados, também mais de 50% da população.'],
      ['Controle externo ordinário?', 'Tribunais de contas de Estados, DF e Municípios.'],
    ],
  },
  {
    id: 'identidade', num: 11, area: 'gestao', icone: '👯', curto: 'IBS x CBS', minutos: 8,
    titulo: 'IBS e CBS: quase gêmeos (art. 149-B)',
    em30s: 'Mesmas regras de incidência, imunidade, crédito e regimes, na mesma lei complementar. Alíquota, lançamento, cobrança e penalidade podem ser diferentes.',
    passos: [
      { tipo: 'texto', titulo: 'De onde veio o IVA dual', html: `
        <p>A emenda juntou a <b>PEC 45</b> (Câmara) e a <b>PEC 110</b> (Senado), que propunham um IVA <b>único</b>, como na maioria dos países. O resultado foi o IVA <b>dual</b> (CBS federal + IBS de Estados e Municípios), inspirado em Canadá e Índia, por causa do nosso federalismo de três níveis.</p>
        <p>Para o contribuinte sentir um só, a Constituição exige <b>identidade das regras</b>.</p>` },
      { tipo: 'texto', titulo: 'O que é obrigatoriamente igual', html: `
        <div class="grade">
          <div><b>1</b>Fato gerador, base de cálculo, não incidência e sujeito passivo</div>
          <div><b>2</b>Imunidades</div>
          <div><b>3</b>Não cumulatividade e creditamento</div>
          <div><b>4</b>Regimes específicos, diferenciados e favorecidos</div>
        </div>
        <p>Os dois têm de ser instituídos pela <b>mesma lei complementar</b> (foi a LC 214/2025).</p>
        <div class="caixa cuidado"><b>Fora do espelho</b><br>Alíquotas, lançamento, penalidades, dívida ativa, representação administrativa e judicial, e cobrança administrativa (parcelamento, autorregularização, protesto, arrolamento, cadastro de inadimplentes, averbação, devedor contumaz). O Prouni é só da CBS.</div>` },
      { tipo: 'lab', lab: 'identidade' },
      { tipo: 'questao', id: 'q24' },
      { tipo: 'resumo', itens: ['Mesma LC e mesmas regras de incidência, imunidade, crédito e regimes.', 'Alíquota, lançamento, penalidade e cobrança podem diferir.', 'Harmonização obrigatória; integrar o contencioso depende de LC.'] },
    ],
    pegadinhas: ['Colocar a alíquota na regra de identidade.', 'Dizer que o contencioso já é integrado.'],
    cartoes: [
      ['A alíquota de IBS e CBS precisa ser igual?', 'Não. Está fora da identidade.'],
      ['Lei que institui IBS e CBS?', 'A mesma lei complementar: LC 214/2025.'],
      ['Integração do contencioso?', 'A Constituição diz que lei complementar poderá prever.'],
    ],
  },
  {
    id: 'fndr', num: 12, area: 'gestao', icone: '🏗️', curto: 'FNDR', minutos: 7,
    titulo: 'Fundo Nacional de Desenvolvimento Regional',
    em30s: 'Dinheiro da União para os Estados e DF (não para Municípios), repartido 30% por população e 70% pelo FPE.',
    passos: [
      { tipo: 'texto', titulo: 'Para que serve', html: `
        <p>Sem benefício fiscal de ICMS, Estados do Norte, Nordeste e Centro-Oeste perdem a ferramenta que usavam para atrair empresas. O FNDR é a contrapartida da União, para <b>reduzir desigualdades regionais e sociais</b>.</p>
        <ul>
          <li>Estudos, projetos e obras de <b>infraestrutura</b>.</li>
          <li><b>Fomento</b> a atividades produtivas que gerem emprego e renda, inclusive com <b>subvenções</b> econômicas e financeiras.</li>
          <li><b>Ciência, tecnologia e inovação</b>.</li>
        </ul>
        <p>O Estado decide onde aplicar, priorizando <b>sustentabilidade ambiental e redução de carbono</b>. É <b>vedada a retenção</b> ou restrição dos repasses.</p>` },
      { tipo: 'texto', titulo: 'A fórmula', html: `
        <p>O <b>TCU</b> calcula o coeficiente de cada Estado:</p>
        <ol class="fluxo"><li><b>30%</b> população</li><li><b>70%</b> coeficiente no <b>FPE</b></li></ol>
        <p class="mini">FPE é o Fundo de Participação dos Estados: parte do que a União arrecada de IR e IPI e entrega aos Estados.</p>` },
      { tipo: 'lab', lab: 'fndr' },
      { tipo: 'questao', id: 'q25' },
      { tipo: 'questao', id: 'q26' },
      { tipo: 'resumo', itens: ['União → Estados e DF.', 'Infraestrutura, fomento e inovação, com prioridade ambiental.', '30% população + 70% FPE, calculado pelo TCU.'] },
    ],
    pegadinhas: ['Inverter 30 e 70.', 'Incluir Municípios no FNDR.'],
    cartoes: [
      ['Pesos do FNDR?', 'População 30%, FPE 70%.'],
      ['Quem calcula os coeficientes do FNDR?', 'O TCU.'],
    ],
  },
  {
    id: 'compensacao', num: 13, area: 'gestao', icone: '🤝', curto: 'Compensação', minutos: 8, destaque: 'Boa para cair',
    titulo: 'Fundo de Compensação de Benefícios Fiscais',
    em30s: 'Quem tinha benefício de ICMS oneroso (prazo certo + condição), concedido até 31/05/2023, é compensado de 2029 a 2032 com dinheiro da União.',
    passos: [
      { tipo: 'texto', titulo: 'O problema que ele resolve', html: `
        <p><b>Benefício oneroso</b> (art. 178 do CTN): dado por <b>prazo certo</b> e <b>sob condições</b>. Quem cumpriu tem direito adquirido; nem lei pode revogar.</p>
        <p>Só que a emenda mandou reduzir <b>todos</b> os benefícios de 2029 a 2032. Para pagar a diferença, a <b>União</b> abastece o fundo.</p>` },
      { tipo: 'texto', titulo: 'Quem tem direito', html: `
        <ul>
          <li>Pessoa <b>física ou jurídica</b> com benefício oneroso de ICMS.</li>
          <li>Concedido regularmente até <b>31 de maio de 2023</b> (depois disso, todo mundo já sabia da reforma).</li>
          <li>Que continue <b>cumprindo as condições</b> (o Estado informa isso no portal nacional de transparência, no Confaz).</li>
        </ul>
        <div class="grade">
          <div><b>Faltou dinheiro?</b>A União <b>deverá</b> complementar.</div>
          <div><b>Sobrou em 31/12/2032?</b>Vai para o <b>FNDR</b>.</div>
        </div>` },
      { tipo: 'lab', lab: 'direito' },
      { tipo: 'questao', id: 'q27' },
      { tipo: 'questao', id: 'q28' },
      { tipo: 'questao', id: 'q29' },
      { tipo: 'resumo', itens: ['Oneroso = prazo certo + condição.', 'Corte: concedido até 31/05/2023.', 'Compensa de 2029 a 2032.', 'Falta: União deve completar. Sobra: FNDR.'] },
    ],
    pegadinhas: ['"A União poderá complementar": deverá.', '"Sobra volta ao Tesouro": vai ao FNDR.', 'Compensar benefício concedido depois de 31/05/2023.'],
    cartoes: [
      ['O que é benefício oneroso?', 'Concedido por prazo certo e sob condição.'],
      ['Data de corte para compensação?', '31/05/2023.'],
      ['Saldo do fundo em 31/12/2032?', 'Vai para o FNDR.'],
    ],
  },
];
