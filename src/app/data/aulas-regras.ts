import { Aula } from './types';

/** desenho do quadro: compra interna x importação */
const QUADRO_COMPRAS = `
<svg viewBox="0 0 360 190" width="100%" role="img" aria-label="Indústria vende viaturas para o Estado de Alagoas; na importação da China, Alagoas é o contribuinte" style="max-width:520px;display:block;margin:8px auto">
  <circle cx="45" cy="50" r="30" fill="var(--sup2)" stroke="var(--acc)" stroke-width="2.5"/>
  <text x="45" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="var(--tinta)">Indústria</text>
  <text x="45" y="61" text-anchor="middle" font-size="9" fill="var(--suave)">contribuinte</text>
  <circle cx="190" cy="95" r="34" fill="var(--prim-fraco)" stroke="var(--acc)" stroke-width="2.5"/>
  <text x="190" y="93" text-anchor="middle" font-size="15" font-weight="800" fill="var(--tinta)">AL</text>
  <text x="190" y="108" text-anchor="middle" font-size="9" fill="var(--suave)">compra</text>
  <circle cx="45" cy="145" r="30" fill="var(--sup2)" stroke="var(--aviso-linha)" stroke-width="2.5"/>
  <text x="45" y="149" text-anchor="middle" font-size="12" font-weight="700" fill="var(--tinta)">China</text>
  <path d="M76 57 L152 83" stroke="var(--tinta)" stroke-width="2"/><path d="M152 83 l-12 1 l5 -9 z" fill="var(--tinta)"/>
  <path d="M76 137 L152 108" stroke="var(--tinta)" stroke-width="2"/><path d="M152 108 l-8 9 l-4 -10 z" fill="var(--tinta)"/>
  <text x="112" y="55" text-anchor="middle" font-size="17">🚓</text>
  <text x="112" y="148" text-anchor="middle" font-size="17">🚢</text>
  <text x="235" y="50" font-size="11" fill="var(--tinta)">compra interna:</text>
  <text x="235" y="65" font-size="11" fill="var(--suave)">AL só paga o preço</text>
  <text x="235" y="80" font-size="11" fill="var(--suave)">(contribuinte de fato)</text>
  <text x="235" y="135" font-size="11" fill="var(--tinta)">importação:</text>
  <text x="235" y="150" font-size="11" fill="var(--suave)">AL é o contribuinte</text>
  <text x="235" y="165" font-size="11" font-weight="700" fill="var(--acc)">→ imunidade</text>
  <rect x="150" y="150" width="80" height="26" rx="6" fill="none" stroke="var(--acc)" stroke-width="2"/>
  <text x="190" y="167" text-anchor="middle" font-size="12" font-weight="800" fill="var(--acc)">art. 149-C</text>
</svg>`;

export const AULAS_REGRAS: Aula[] = [
  {
    id: 'principios', num: 4, area: 'regras', icone: '🌱', curto: 'Princípios', minutos: 7,
    titulo: 'Princípios novos e regressividade',
    em30s: 'STJ coopera com o meio ambiente: Simplicidade, Transparência, Justiça, Cooperação e defesa do Meio ambiente. Valem para TODO o sistema tributário.',
    passos: [
      { tipo: 'texto', titulo: '"STJ coopera com o meio ambiente"', html: `
        <div class="grade">
          <div><b>S</b>Simplicidade</div><div><b>T</b>Transparência</div><div><b>J</b>Justiça tributária</div>
          <div><b>Coopera</b>Cooperação</div><div><b>Meio ambiente</b>Defesa do meio ambiente</div>
        </div>
        <p>Art. 145, § 3º. Não são só do IBS e da CBS: valem para <b>todos os tributos</b>, inclusive ICMS e ISS.</p>` },
      { tipo: 'texto', titulo: 'Incentivo regional agora olha o verde', html: `
        <p>Art. 43, § 4º: sempre que possível, os incentivos regionais concedidos pela <b>União</b> consideram <b>sustentabilidade ambiental</b> e <b>redução de carbono</b>.</p>
        <p>Essa dupla (ambiente e carbono) reaparece em vários pontos da emenda, inclusive no FNDR.</p>` },
      { tipo: 'texto', titulo: 'Atenuar a regressividade', html: `
        <p>Art. 145, § 4º: as mudanças na legislação tributária <b>buscarão atenuar os efeitos regressivos</b>. É norma programática: aponta uma direção.</p>
        <p>Imposto sobre consumo é regressivo por natureza: o mesmo arroz tem o mesmo imposto para o rico e para o pobre, mas pesa muito mais em quem gasta quase toda a renda consumindo.</p>
        <div class="caixa cuidado"><b>Já caiu (FGV)</b><br>Projeto que aumentava o ICMS de leite e arroz: <b>inconstitucional</b>, por ferir o § 4º.</div>` },
      { tipo: 'lab', lab: 'regressivo' },
      { tipo: 'teste', titulo: 'Assertiva extra', itens: [
        { texto: 'A legislação tributária buscará atenuar os efeitos regressivos dos tributos, o que alcança a tributação sobre o consumo.', certo: true, porque: 'art. 145, § 4º.' },
      ] },
      { tipo: 'resumo', itens: ['STJ coopera com o meio ambiente.', 'Princípios valem para todo o sistema.', 'Incentivos regionais: sustentabilidade e carbono.', 'Atenuar a regressividade.'] },
    ],
    pegadinhas: ['Dizer que os princípios do art. 145, § 3º valem só para IBS e CBS.', 'Dizer que a reforma eliminou a regressividade: a regra é buscar atenuar.'],
    cartoes: [
      ['Princípios do art. 145, § 3º?', 'Simplicidade, transparência, justiça tributária, cooperação e defesa do meio ambiente.'],
      ['Critérios dos incentivos regionais (art. 43, § 4º)?', 'Sustentabilidade ambiental e redução das emissões de carbono.'],
    ],
  },
  {
    id: 'compras', num: 5, area: 'regras', icone: '🏛️', curto: 'Compras governamentais', minutos: 11, destaque: 'Favorita da banca',
    titulo: 'Compras governamentais (art. 149-C)',
    em30s: 'Quando administração direta, autarquia ou fundação pública compra, zera a alíquota dos outros entes e tudo vai para o comprador.',
    passos: [
      { tipo: 'texto', titulo: 'A quem se aplica', html: `
        <div class="grade">
          <div><b>✓ Aplica</b>Administração direta, autarquias e fundações públicas.</div>
          <div><b>✗ Não aplica</b>Empresa pública e sociedade de economia mista.</div>
        </div>
        <p>Exemplo: o Estado de Alagoas compra viaturas. A alíquota da <b>CBS</b> (União) vai a zero, a do <b>IBS de Maceió</b> vai a zero, e a do <b>IBS de Alagoas</b> sobe na mesma medida. A carga total não muda.</p>` },
      { tipo: 'lab', lab: 'compras' },
      { tipo: 'texto', titulo: 'Não é imunidade recíproca (o desenho do quadro)', html: `
        ${QUADRO_COMPRAS}
        <p><b>Compra no Brasil:</b> quem é contribuinte é a indústria. Alagoas só arca com o preço, como qualquer comprador. Não há imunidade recíproca; há compra governamental.</p>
        <p><b>Importação:</b> o importador é o contribuinte, então há imunidade recíproca. Mas ela é <b>operada pela mesma mecânica do art. 149-C</b>.</p>
        <p class="mini">Imunidade recíproca existiria, por exemplo, se o <b>Estado</b> fosse o vendedor. E ela continua existindo: é cláusula pétrea.</p>` },
      { tipo: 'questao', id: 'q12' },
      { tipo: 'questao', id: 'q13' },
      { tipo: 'questao', id: 'q14' },
      { tipo: 'resumo', itens: ['Só direta, autarquias e fundações.', 'Arrecadação integral ao comprador, mantendo a carga.', 'LC pode reduzir as alíquotas de modo uniforme.', 'Importação: imunidade recíproca operada pelo art. 149-C.'] },
    ],
    pegadinhas: ['Incluir empresa pública ou sociedade de economia mista.', 'Dizer que a compra interna é caso de imunidade recíproca.', 'Dizer que não pode haver redução uniforme.'],
    cartoes: [
      ['A quem se aplica o art. 149-C?', 'Administração direta, autarquias e fundações públicas.'],
      ['Compra de Alagoas: para quem vai o IBS e a CBS?', 'Todo para Alagoas; CBS e IBS municipal zeram.'],
      ['Imunidade recíproca na importação pública?', 'Existe, operada como compra governamental.'],
    ],
  },
  {
    id: 'ibs', num: 6, area: 'regras', icone: '🧾', curto: 'IBS: base e alíquota', minutos: 12,
    titulo: 'IBS: o que alcança e quanto cobra',
    em30s: 'Base ampla (bens, direitos e serviços), incide na importação, não na exportação; alíquota de cada ente, somada pelo DESTINO.',
    passos: [
      { tipo: 'texto', titulo: 'Base ampla', html: `
        <p>Incide sobre operações com bens <b>materiais e imateriais</b>, inclusive <b>direitos</b>, e com <b>serviços</b>. A doutrina chama essa base ampla de <i>supply</i>. O ICMS é restrito a mercadorias e alguns serviços.</p>
        <p><b>Importação:</b> incide sempre, mesmo pessoa física que não é contribuinte habitual, para qualquer finalidade.</p>
        <p>O IBS é de competência <b>compartilhada</b> entre Estados, DF e os mais de 5.000 Municípios.</p>` },
      { tipo: 'texto', titulo: '3 imunidades que MANTÊM o crédito', html: `
        <p>A regra da não cumulatividade: saída isenta ou imune <b>anula</b> o crédito anterior. Três exceções:</p>
        <div class="grade">
          <div><b>📦 Exportação</b>Imunidade com crédito aproveitado.</div>
          <div><b>📚 Cultural</b>Livros, jornais, periódicos e o papel para imprimir.</div>
          <div><b>📺 Comunicação gratuita</b>Rádio e TV de recepção livre.</div>
        </div>
        <p class="mini">Detalhe: a manutenção de crédito da rádio e TV vem da <b>LC 214</b>, não da Constituição.</p>` },
      { tipo: 'texto', titulo: 'Três nomes de alíquota', html: `
        <div class="rola"><table>
          <tr><th>Nome</th><th>Quem fixa</th><th>Para quê</th></tr>
          <tr><td><b>Referência</b></td><td>Senado, por resolução, uma por esfera</td><td>Vale se o ente não fixar a sua</td></tr>
          <tr><td><b>Do ente</b></td><td>Cada ente, por lei específica (pode ser ordinária)</td><td>Vale para todas as operações, salvo exceções da Constituição</td></tr>
          <tr><td><b>Padrão</b></td><td>Nome da LC 214 para essa alíquota geral</td><td>No IBS não se fala "alíquota modal", que é termo do ICMS</td></tr>
        </table></div>
        <p>A <b>legislação</b> é única e uniforme no País. A <b>alíquota</b> não.</p>
        <div class="caixa analogia"><b>E se Arapiraca não fixar a dela?</b><br>Cobra-se mesmo assim, com a alíquota de referência municipal.</div>` },
      { tipo: 'lab', lab: 'destino' },
      { tipo: 'texto', titulo: 'Por fora, e quem entra na base de quem', html: `
        <ul>
          <li>O IBS <b>não integra a própria base</b>.</li>
          <li>Também não integra a base do Imposto Seletivo, da CBS, do PIS nem da Cofins.</li>
          <li>Já o <b>Imposto Seletivo integra a base do IBS</b>.</li>
        </ul>
        <p>Sempre que possível, o valor do imposto aparece no documento fiscal. "Sempre que possível" porque há regimes específicos sem nota, com declaração própria (a DeRE).</p>` },
      { tipo: 'texto', titulo: 'Benefício fiscal: só o que está na Constituição', html: `
        <p>O IBS não recebe incentivo nem benefício fiscal, salvo o que a própria Constituição previu. Novo benefício só com <b>emenda</b>.</p>
        <div class="grade">
          <div><b>Regimes específicos</b>Mudam alíquota, base ou creditamento: combustíveis, serviços financeiros, planos de saúde, imóveis, cooperativas, SAF, hotelaria e eventos, bares e restaurantes.</div>
          <div><b>Diferenciados</b>Reduções de 100%, 60% ou 30%, algumas isenções e crédito presumido.</div>
          <div><b>Favorecidos</b>Zona Franca de Manaus, áreas de livre comércio e Simples Nacional.</div>
        </div>` },
      { tipo: 'lab', lab: 'regimes' },
      { tipo: 'questao', id: 'q15' },
      { tipo: 'questao', id: 'q16' },
      { tipo: 'resumo', itens: ['Base ampla; importação sim, exportação não.', 'Crédito mantido: exportação, livros/jornais, rádio e TV livres.', 'Alíquota do destino: Estado + Município.', 'Seletivo entra na base do IBS; IBS não entra na do Seletivo.'] },
    ],
    pegadinhas: ['Somar alíquotas da origem.', 'Dizer que a alíquota é uniforme no País (uniforme é a legislação).', 'Inverter: IBS na base do Seletivo.'],
    cartoes: [
      ['Quem fixa a alíquota de referência?', 'O Senado, por resolução.'],
      ['Se o Município não fixar alíquota?', 'Aplica-se a de referência da esfera municipal.'],
      ['Imunidades com manutenção de crédito?', 'Exportação, imunidade cultural e radiodifusão livre e gratuita.'],
      ['Imposto Seletivo e base do IBS?', 'O Seletivo entra na base do IBS; o contrário não.'],
    ],
  },
  {
    id: 'credito', num: 7, area: 'regras', icone: '🔁', curto: 'Crédito', minutos: 11, destaque: 'Muito cobrado',
    titulo: 'Não cumulatividade e crédito',
    em30s: 'Crédito é a regra (financeiro, até uso e consumo); só fica de fora o uso pessoal. Lei complementar pode exigir que o imposto tenha sido pago.',
    passos: [
      { tipo: 'texto', titulo: 'Crédito financeiro e amplo', html: `
        <p>Compensa-se o imposto devido com o <b>cobrado</b> (destacado) nas aquisições de bens, direitos e serviços.</p>
        <p>No ICMS o crédito é <b>físico</b>; no IBS é <b>financeiro</b>: entra até o material de uso e consumo da empresa.</p>
        <p><b>A única saída</b> (a palavra "exclusivamente" está certa): o que for de <b>uso ou consumo pessoal</b>, a confusão entre empresa e pessoa. O fisco é que precisa enquadrar; a LC 214 traz lista de exemplos.</p>` },
      { tipo: 'lab', lab: 'pessoal' },
      { tipo: 'texto', titulo: 'Condicionar o crédito ao pagamento', html: `
        <p>A Constituição permite que a lei complementar só dê o crédito depois de pago o imposto, <b>desde que</b> o contribuinte tenha saída:</p>
        <ul>
          <li><b>Split payment</b>: o imposto é separado na hora da liquidação financeira; ou</li>
          <li><b>RAD</b>: o próprio adquirente recolhe no lugar do fornecedor.</li>
        </ul>
        <p>A LC 214 fez isso (art. 27): o débito se extingue por <b>pagamento, compensação, split payment, recolhimento pelo adquirente</b> ou <b>por responsável</b>.</p>` },
      { tipo: 'lab', lab: 'cadeia' },
      { tipo: 'texto', titulo: 'Bens de capital: o fim do trauma', html: `
        <p>No ICMS o crédito da máquina vem em <b>48 parcelas</b>, cheio de restrições. No IBS a lei pode desonerar por:</p>
        <ol class="fluxo"><li>crédito <b>integral e imediato</b></li><li><b>diferimento</b></li><li>redução de <b>100%</b> das alíquotas</li></ol>` },
      { tipo: 'questao', id: 'q17' },
      { tipo: 'questao', id: 'q18' },
      { tipo: 'questao', id: 'q19' },
      { tipo: 'resumo', itens: ['Crédito financeiro; só o uso pessoal fica de fora.', 'LC pode exigir o pagamento (com split ou RAD).', 'Bens de capital: crédito imediato, diferimento ou alíquota zero.', 'O que gerou crédito não é distribuído aos entes.'] },
    ],
    pegadinhas: ['"A Constituição proíbe condicionar o crédito ao pagamento."', 'Distribuir aos entes o imposto que virou crédito.', 'Achar que uso e consumo da empresa não dá crédito.'],
    cartoes: [
      ['O que não gera crédito?', 'Uso ou consumo pessoal.'],
      ['Quando a LC pode exigir pagamento para dar crédito?', 'Se houver split payment ou recolhimento pelo adquirente (RAD).'],
      ['Três formas de desonerar bens de capital?', 'Crédito integral e imediato, diferimento ou redução de 100%.'],
    ],
  },
];
