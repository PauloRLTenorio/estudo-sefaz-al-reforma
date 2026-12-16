import { Aula } from './types';

export const AULAS_TRANSICAO: Aula[] = [
  {
    id: 'quadro', num: 1, area: 'transicao', icone: '🖍️', curto: 'O quadro da transição', minutos: 7, destaque: 'Comece aqui',
    titulo: 'O quadro da transição, rabisco por rabisco',
    em30s: '2026 testa 1%. 2027 tira PIS e Cofins e traz CBS e Seletivo. 2029 a 2032 o ICMS e o ISS descem. 2033 acabaram.',
    passos: [
      { tipo: 'texto', titulo: 'O quadro completo', html: `
        <a href="quadro-transicao.jpg" target="_blank" rel="noopener"><img src="quadro-transicao.jpg" width="1062" height="650" alt="Quadro da transição dos tributos de 2024 a 2033, com anotações em vermelho" style="width:100%;height:auto;border-radius:10px;border:1px solid var(--linha)"></a>
        <p class="mini">Toque na imagem para abrir grande e ampliar com os dedos.</p>
        <div class="grade">
          <div><b>Transição dos tributos</b>Uns são extintos e outros criados. É este quadro. Está no ADCT.</div>
          <div><b>Transição federativa</b>Como o dinheiro do IBS é repartido entre os entes. Vem depois.</div>
        </div>
        <p>A banca cobra cada vez mais essa parte: são datas para memorizar, e estamos vivendo a transição.</p>` },
      { tipo: 'lab', lab: 'quadro' },
      { tipo: 'teste', titulo: 'Olhe o quadro e responda', itens: [
        { texto: 'Em 2027 o IPI é extinto.', certo: false, porque: 'a alíquota vai a zero; ele segue para proteger a Zona Franca de Manaus.' },
        { texto: 'Em 2027 também é extinto o IOF sobre seguros.', certo: true, porque: 'junto com PIS e Cofins.' },
        { texto: 'Em 2028 o ICMS já é cobrado a 90% da alíquota.', certo: false, porque: 'a redução só começa em 2029.' },
        { texto: 'Em 2027 e 2028 o IBS de teste é descontado da alíquota da CBS.', certo: true, porque: 'a CBS é reduzida em 0,1 ponto.' },
      ] },
      { tipo: 'resumo', itens: ['2026: CBS 0,9% + IBS 0,1% estadual; o resto não muda.', '2027: saem PIS, Cofins e IOF-Seguros; IPI zerado; CBS plena (menos 0,1) e Seletivo.', '2027-2028: IBS 0,05% + 0,05%.', '2029-2032: ICMS e ISS a 90, 80, 70 e 60%.', '2033: extintos.'] },
    ],
    pegadinhas: ['IPI "extinto" (é zerado).', 'Esquecer o IOF sobre seguros em 2027.', 'Começar a redução do ICMS antes de 2029.'],
    cartoes: [
      ['Além de PIS e Cofins, o que sai em 2027?', 'O IOF sobre seguros.'],
      ['Em que ano o ICMS e o ISS começam a cair?', '2029.'],
    ],
  },
  {
    id: 'teste2026', num: 2, area: 'transicao', icone: '🧪', curto: '2026, o teste', minutos: 8, destaque: 'Cai em data e prazo',
    titulo: '2026: o ano de teste',
    em30s: 'Só se testa o 1%: CBS 0,9% e IBS 0,1% (só estadual). Nada mais muda. O que for pago se compensa com tributo federal.',
    passos: [
      { tipo: 'texto', titulo: 'Duas transições, não confunda', html: `
        <div class="grade">
          <div><b>Dos tributos</b>Uns são extintos e outros criados. Vai de 2026 a 2033. Está no ADCT.</div>
          <div><b>Federativa</b>Como o dinheiro do IBS é repartido entre os entes. Vai de 2029 a 2077.</div>
        </div>
        <p>Estamos dentro da primeira. A banca cobra datas, percentuais e prazos.</p>` },
      { tipo: 'texto', titulo: 'O que acontece em 2026', html: `
        <ul>
          <li><b>CBS 0,9%</b> + <b>IBS 0,1%</b> = 1% de teste.</li>
          <li>O 0,1% do IBS é <b>só estadual</b>. Não há parcela municipal este ano.</li>
          <li>ICMS, ISS, IPI, PIS e Cofins seguem <b>inalterados</b>.</li>
        </ul>
        <div class="caixa cuidado"><b>Na prática</b><br>A Constituição deixou a lei complementar dispensar o recolhimento, e a LC 214 dispensou: quem cumpre as obrigações acessórias só <b>destaca</b> IBS e CBS na nota.</div>` },
      { tipo: 'texto', titulo: 'Se pagou, o que faz com o valor', html: `
        <ol class="fluxo">
          <li>1º compensa com <b>PIS e Cofins</b></li>
          <li>Faltou débito? Qualquer <b>outro tributo federal</b></li>
          <li>Ou pede <b>ressarcimento</b>: até <b>60 dias</b></li>
        </ol>
        <p>E o que o Comitê Gestor recebe desse 0,1%? Não entra na repartição de 25% com os Municípios nem nas vinculações de saúde e educação. Serve primeiro para <b>financiar o Comitê Gestor</b>; o que sobrar vai para o <b>Fundo de Compensação de Benefícios Fiscais</b>.</p>` },
      { tipo: 'lab', lab: 'compensa' },
      { tipo: 'questao', id: 'q1' },
      { tipo: 'questao', id: 'q2' },
      { tipo: 'questao', id: 'q3' },
      { tipo: 'resumo', itens: ['CBS 0,9% + IBS 0,1% estadual.', 'ICMS, ISS, IPI, PIS e Cofins não mudam.', 'Ressarcimento em até 60 dias.', 'O IBS de 2026 não se reparte: vai para o Comitê Gestor e, se sobrar, para o Fundo de Compensação.'] },
    ],
    pegadinhas: ['Dizer que há IBS municipal em 2026.', 'Trocar 60 dias por 90.', 'Aplicar os 25% dos Municípios ao IBS de 2026.'],
    cartoes: [
      ['Alíquotas de teste de 2026?', 'CBS 0,9% e IBS 0,1% (só estadual).'],
      ['Prazo do ressarcimento do IBS/CBS de 2026?', 'Até 60 dias, a pedido.'],
      ['Para onde vai o IBS de 2026?', 'Comitê Gestor; o que sobrar, Fundo de Compensação de Benefícios Fiscais.'],
    ],
  },
  {
    id: 'cronograma', num: 3, area: 'transicao', icone: '🗓️', curto: '2027 a 2033', minutos: 10, destaque: 'Arraste o ano',
    titulo: 'A linha do tempo até 2033',
    em30s: '2027: saem PIS e Cofins, entram CBS cheia e Imposto Seletivo. 2029 a 2032: ICMS e ISS caem 90, 80, 70, 60. 2033: acabaram.',
    passos: [
      { tipo: 'texto', titulo: 'O mapa inteiro em três blocos', html: `
        <ol class="fluxo">
          <li><b>2027 e 2028</b><br>CBS plena e Imposto Seletivo. IBS 0,05% + 0,05%.</li>
          <li><b>2029 a 2032</b><br>ICMS e ISS descem, IBS sobe.</li>
          <li><b>2033</b><br>ICMS e ISS extintos. IBS inteiro.</li>
        </ol>
        <p>Arraste o ano no próximo passo e veja cada tributo mudando.</p>` },
      { tipo: 'lab', lab: 'linha' },
      { tipo: 'texto', titulo: '2027: o ano da virada federal', html: `
        <ul>
          <li><b>PIS e Cofins</b> extintos, desde que a CBS esteja instituída (está).</li>
          <li><b>IOF sobre seguros</b> também acaba.</li>
          <li><b>IPI</b> não é extinto: vai a <b>alíquota zero</b>. Continua só onde protege a industrialização incentivada da <b>Zona Franca de Manaus</b>.</li>
          <li><b>Imposto Seletivo</b> começa: o "imposto do pecado", para desestimular o que faz mal à saúde ou ao meio ambiente.</li>
          <li><b>CBS</b> com alíquota plena, menos <b>0,1 ponto</b> em 2027 e 2028, para compensar o teste do IBS.</li>
        </ul>` },
      { tipo: 'texto', titulo: 'Benefícios fiscais na descida', html: `
        <p>Ao cortar a alíquota em 10 pontos por ano, a maioria dos benefícios <b>já encolhe sozinha</b>. Esses não precisam ser mexidos.</p>
        <p>O benefício que <b>não</b> encolhe com a alíquota tem de ser reduzido por <b>lei do Estado</b>, na mesma proporção, até 2032.</p>
        <div class="caixa analogia"><b>Pense num desconto de 30% sobre o preço</b><br>Se o preço cai, o desconto em reais cai junto. Já um desconto de R$ 30 fixos não muda sozinho: alguém tem de reescrever.</div>` },
      { tipo: 'questao', id: 'q4' },
      { tipo: 'questao', id: 'q5' },
      { tipo: 'questao', id: 'q6' },
      { tipo: 'questao', id: 'q7' },
      { tipo: 'resumo', itens: ['2027: fim de PIS, Cofins e IOF-seguros; IPI zerado; CBS e Imposto Seletivo.', '2027-2028: IBS 0,05% + 0,05%; CBS com 0,1 ponto a menos.', '2029-2032: ICMS e ISS a 90, 80, 70 e 60%.', '2033: ICMS e ISS extintos.'] },
    ],
    pegadinhas: ['"IPI extinto em 2027": não, é alíquota zero.', '"IBS 0,1% estadual e 0,1% municipal": é 0,05 + 0,05.', '"ICMS extinto em 2032": é a partir de 2033.'],
    cartoes: [
      ['O que é extinto em 2027?', 'PIS, Cofins e IOF sobre seguros.'],
      ['E o IPI?', 'Alíquota zero, salvo proteção à Zona Franca de Manaus.'],
      ['ICMS/ISS de 2029 a 2032?', '90%, 80%, 70% e 60%.'],
      ['IBS em 2027 e 2028?', '0,05% estadual + 0,05% municipal.'],
    ],
  },
  {
    id: 'federativa', num: 4, area: 'transicao', icone: '💰', curto: 'Transição federativa', minutos: 14, destaque: 'Cai percentual',
    titulo: 'Transição federativa: quem fica com o dinheiro',
    em30s: 'O IBS todo vai para o Comitê Gestor. Ele retém 80% (90% em 2033) para repartir pela média histórica e vai soltando até 2078.',
    passos: [
      { tipo: 'texto', titulo: 'Tudo passa pelo Comitê Gestor', html: `
        <p>Nenhum real de IBS cai direto no caixa do Estado. Vai tudo para o <b>Comitê Gestor</b>, que separa uma fatia e a reparte conforme o que cada ente <b>arrecadava antes</b> (média de <b>2019 a 2026</b>).</p>
        <div class="caixa analogia"><b>Por que isso existe</b><br>O ICMS favorecia quem <b>vende</b> (origem). O IBS favorece quem <b>consome</b> (destino). Para ninguém quebrar de um ano para o outro, a mudança é em câmera lenta.</div>` },
      { tipo: 'texto', titulo: 'A tabela que você precisa levar', html: `
        <div class="rola"><table>
          <tr><th>Período</th><th>Quanto é retido para a média histórica</th></tr>
          <tr><td>2029 a 2032</td><td><b>80%</b></td></tr>
          <tr><td>2033</td><td><b>90%</b></td></tr>
          <tr><td>2034 a 2077</td><td>os 90% caem <b>1/45 por ano</b> (2 pontos por ano)</td></tr>
          <tr><td>2078 em diante</td><td>nada: só destino</td></tr>
        </table></div>
        <p>A apuração usa a <b>alíquota de referência</b> (fixada pelo Senado), não a que o ente escolheu.</p>` },
      { tipo: 'texto', titulo: 'Qual é a "receita média" de cada um', html: `
        <div class="grade">
          <div><b>Estado</b>ICMS <b>menos</b> a cota-parte dos Municípios, <b>mais</b> receitas de certos fundos estaduais.</div>
          <div><b>Município</b>ISS <b>mais</b> a cota-parte do ICMS.</div>
        </div>` },
      { tipo: 'texto', titulo: 'Seguro-receita: o colete salva-vidas', html: `
        <p>Do que <b>sobra</b> depois da retenção histórica, mais <b>5%</b> são separados para os entes que mais perderam. Também chamado de <b>mecanismo de equalização</b>.</p>
        <p>Em 2029: retidos 80, sobram 20. 5% de 20 = <b>1</b> (seguro) e <b>19</b> vão pelo destino.</p>
        <div class="caixa cuidado"><b>Quem recebe</b><br>Quem tem as <b>menores razões</b> entre o IBS que passaria a arrecadar e a receita média que tinha. Razão pequena = perdeu muito.</div>` },
      { tipo: 'lab', lab: 'federativa' },
      { tipo: 'texto', titulo: 'Depois, o Estado ainda reparte 25%', html: `
        <p>Do IBS do Estado, <b>25%</b> vão para os Municípios, e o próprio Comitê Gestor já entrega direto (o Estado só informa os índices).</p>
        <div class="rola"><table>
          <tr><th>Critério no IBS</th><th>Peso</th></tr>
          <tr><td>População</td><td><b>80%</b></td></tr>
          <tr><td>Educação (aprendizagem e equidade)</td><td><b>10%</b></td></tr>
          <tr><td>Preservação ambiental</td><td><b>5%</b></td></tr>
          <tr><td>Partes iguais para todos</td><td><b>5%</b></td></tr>
        </table></div>
        <p class="mini">No ICMS de hoje é bem diferente: no mínimo 65% pelo valor adicionado e até 35% conforme lei estadual.</p>` },
      { tipo: 'lab', lab: 'cota' },
      { tipo: 'teste', titulo: 'Assertivas extras', itens: [
        { texto: 'O IBS só passará a ser cobrado em 2027, com alíquota estadual de 0,05% e municipal de 0,05%.', certo: false, porque: 'já é cobrado em 2026 (0,1% estadual). Os 0,05 + 0,05 valem em 2027 e 2028.' },
        { texto: 'Após 2033, pertencerá ao Município onde ocorrer a circulação da mercadoria 25% do IBS ali arrecadado.', certo: false, porque: 'os 25% são repartidos por população, educação, ambiente e partes iguais, não pelo local da operação.' },
      ] },
      { tipo: 'questao', id: 'q8' },
      { tipo: 'questao', id: 'q9' },
      { tipo: 'questao', id: 'q10' },
      { tipo: 'questao', id: 'q11' },
      { tipo: 'resumo', itens: ['Retenção: 80% (2029-32), 90% (2033), depois cai 1/45 por ano até 2077.', 'Critério do retido: receita média 2019-2026.', 'Seguro-receita: 5% do restante, para as menores razões.', 'Municípios: 25%, com 80/10/5/5.'] },
    ],
    pegadinhas: ['"Distribui pela população": o retido vai pela receita histórica.', '"Maiores razões" no seguro-receita: são as menores.', 'Usar a alíquota do ente: é a de referência.', 'Confundir o 80% da retenção com o 80% da população na cota municipal.'],
    cartoes: [
      ['Percentual retido de 2029 a 2032? E em 2033?', '80% e 90%.'],
      ['Base da receita média?', '2019 a 2026.'],
      ['Seguro-receita: quanto e para quem?', '5% do remanescente, para os entes com as menores razões.'],
      ['Critérios dos 25% municipais do IBS?', '80% população, 10% educação, 5% ambiente, 5% igual para todos.'],
    ],
  },
];
