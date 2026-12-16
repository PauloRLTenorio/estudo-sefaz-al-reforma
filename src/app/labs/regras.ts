import { Component, computed, signal } from '@angular/core';
import { num } from '../core/util';
import { Classificar, Peca } from './classificar';

const reais = (v: number) => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ---------- regressividade ---------- */
@Component({
  selector: 'lab-regressivo',
  template: `
    <div class="duas">
      <label class="faixa">Renda da Ana <output>{{ r(ana()) }}</output>
        <input type="range" min="1500" max="10000" step="500" [value]="ana()" (input)="ana.set(+$any($event.target).value)" /></label>
      <label class="faixa">Renda do Beto <output>{{ r(beto()) }}</output>
        <input type="range" min="5000" max="60000" step="1000" [value]="beto()" (input)="beto.set(+$any($event.target).value)" /></label>
    </div>
    <p class="mini">Os dois compram a mesma cesta de <b>R$ 800</b>, com <b>R$ 150</b> de imposto embutido.</p>
    <div class="placar" role="status">
      <div><small>Ana paga</small><div class="numero">R$ 150</div><small>{{ p(ana()) }} da renda dela</small></div>
      <div><small>Beto paga</small><div class="numero">R$ 150</div><small>{{ p(beto()) }} da renda dele</small></div>
    </div>
    <div class="msg" [class.aviso]="ana() < beto()"><p>{{ ana() < beto() ? 'Mesmo imposto em reais, peso maior em quem ganha menos: isso é regressividade.' : 'Com rendas iguais ou invertidas, mude os controles para ver a regressividade.' }}</p></div>
    <p class="mini suave">Valores inventados.</p>
  `,
})
export class LabRegressivo {
  readonly ana = signal(2000);
  readonly beto = signal(30000);
  readonly r = reais;
  p(renda: number) {
    return num((150 / renda) * 100, 1) + '%';
  }
}

/* ---------- compras governamentais ---------- */
type Comprador = 'estado' | 'municipio' | 'uniao' | 'autarquia' | 'estatal';

@Component({
  selector: 'lab-compras',
  template: `
    <p class="mini"><b>Quem está comprando R$ 1.000 em equipamentos?</b></p>
    <div class="controles">
      @for (c of compradores; track c.id) { <button class="p" [attr.aria-pressed]="quem() === c.id" (click)="quem.set(c.id)">{{ c.nome }}</button> }
    </div>
    <div class="palco">
      @for (l of linhas(); track l.nome) {
        <div class="lin">
          <b>{{ l.nome }}</b>
          <span class="trilho"><i [style.width.%]="(l.v / 28) * 100" [style.background]="l.cor"></i></span>
          <span class="val">{{ n(l.v) }}%</span>
        </div>
      }
    </div>
    <div class="msg" [class.ok]="quem() !== 'estatal'" [class.aviso]="quem() === 'estatal'" role="status"><p>{{ fala() }}</p></div>
    <p class="mini suave">Alíquotas inventadas (CBS 9%, IBS estadual 15%, municipal 4%) só para mostrar o movimento. O total não muda.</p>
  `,
  styles: `
    .lin { display: grid; grid-template-columns: 108px 1fr 44px; gap: 8px; align-items: center; margin-bottom: 8px; font-size: 0.86rem; }
    .trilho { height: 16px; background: var(--linha); border-radius: 99px; overflow: hidden; }
    .trilho i { display: block; height: 100%; transition: width 0.45s; }
    .val { text-align: right; font-variant-numeric: tabular-nums; }
  `,
})
export class LabCompras {
  readonly compradores: { id: Comprador; nome: string }[] = [
    { id: 'estado', nome: 'Estado de AL' },
    { id: 'municipio', nome: 'Município de Maceió' },
    { id: 'uniao', nome: 'União' },
    { id: 'autarquia', nome: 'Autarquia estadual' },
    { id: 'estatal', nome: 'Empresa pública' },
  ];
  readonly quem = signal<Comprador>('estado');
  readonly n = (v: number) => num(v, 1);
  readonly linhas = computed(() => {
    const q = this.quem();
    const v = q === 'estatal' ? [9, 15, 4] : q === 'uniao' ? [28, 0, 0] : q === 'municipio' ? [0, 0, 28] : [0, 28, 0];
    return [
      { nome: 'CBS (União)', v: v[0], cor: 'var(--g2)' },
      { nome: 'IBS de Alagoas', v: v[1], cor: 'var(--g5)' },
      { nome: 'IBS de Maceió', v: v[2], cor: 'var(--g4)' },
    ];
  });
  readonly fala = computed(
    () =>
      ({
        estado: 'CBS e IBS municipal zeram; a alíquota do Estado sobe para 28%. Tudo fica com Alagoas.',
        municipio: 'CBS e IBS estadual zeram. Tudo vai para Maceió.',
        uniao: 'As duas parcelas de IBS zeram. Tudo vai como CBS para a União.',
        autarquia: 'Autarquia entra na regra: o dinheiro vai para o ente dela, o Estado.',
        estatal: 'Empresa pública (e sociedade de economia mista) fica FORA: cada ente recebe a sua parte, como numa compra comum.',
      })[this.quem()],
  );
}

/* ---------- alíquota pelo destino ---------- */
const CIDADES = [
  { nome: 'Maceió (AL)', uf: 'Alagoas', est: 18, mun: 5 },
  { nome: 'Arapiraca (AL)', uf: 'Alagoas', est: 18, mun: 3 },
  { nome: 'Goiânia (GO)', uf: 'Goiás', est: 17, mun: 4 },
  { nome: 'Recife (PE)', uf: 'Pernambuco', est: 20, mun: 4 },
];

@Component({
  selector: 'lab-destino',
  template: `
    <div class="duas">
      <div><p class="mini"><b>Quem vende está em</b></p><div class="controles">
        @for (c of cidades; track c.nome) { <button class="p" [attr.aria-pressed]="de() === $index" (click)="de.set($index)">{{ c.nome }}</button> }
      </div></div>
      <div><p class="mini"><b>A mercadoria vai para</b></p><div class="controles">
        @for (c of cidades; track c.nome) { <button class="p" [attr.aria-pressed]="para() === $index" (click)="para.set($index)">{{ c.nome }}</button> }
      </div></div>
    </div>
    <div class="palco nota" role="status">
      <p class="mini suave">NOTA FISCAL · venda de R$ 100,00 · {{ cidades[de()].nome }} → {{ d().nome }}</p>
      <table>
        <tr><td>IBS estadual ({{ d().uf }})</td><td>{{ d().est }}%</td><td>R$ {{ d().est }},00</td></tr>
        <tr><td>IBS municipal ({{ d().nome }})</td><td>{{ d().mun }}%</td><td>R$ {{ d().mun }},00</td></tr>
        <tr><th>IBS por fora</th><th>{{ d().est + d().mun }}%</th><th>R$ {{ d().est + d().mun }},00</th></tr>
      </table>
    </div>
    <div class="msg"><p>Troque quem vende: <b>nada muda</b>. Só o destino decide a alíquota.</p></div>
    <p class="mini suave">Alíquotas inventadas. A CBS ficou de fora para simplificar.</p>
  `,
  styles: `table { background: var(--sup); }`,
})
export class LabDestino {
  readonly cidades = CIDADES;
  readonly de = signal(2);
  readonly para = signal(0);
  readonly d = computed(() => CIDADES[this.para()]);
}

/* ---------- regimes ---------- */
@Component({
  selector: 'lab-regimes',
  imports: [Classificar],
  template: `<app-classificar [caixas]="caixas" [pecas]="pecas" />`,
})
export class LabRegimes {
  readonly caixas = ['Específico', 'Diferenciado', 'Favorecido'];
  readonly pecas: Peca[] = [
    { t: 'Simples Nacional', caixa: 2, porque: 'é regime favorecido.' },
    { t: 'Combustíveis', caixa: 0, porque: 'regime específico.' },
    { t: 'Redução de 60%', caixa: 1, porque: 'reduções de alíquota são do diferenciado.' },
    { t: 'Zona Franca de Manaus', caixa: 2, porque: 'favorecido.' },
    { t: 'Planos de saúde', caixa: 0, porque: 'específico.' },
    { t: 'Crédito presumido', caixa: 1, porque: 'aparece no diferenciado.' },
    { t: 'Bares e restaurantes', caixa: 0, porque: 'específico.' },
    { t: 'Áreas de livre comércio', caixa: 2, porque: 'favorecido.' },
    { t: 'Bens imóveis', caixa: 0, porque: 'específico.' },
  ];
}

/* ---------- uso pessoal ---------- */
@Component({
  selector: 'lab-pessoal',
  imports: [Classificar],
  template: `<app-classificar [caixas]="caixas" [pecas]="pecas" />`,
})
export class LabPessoal {
  readonly caixas = ['✓ Dá crédito', '✗ Uso pessoal'];
  readonly pecas: Peca[] = [
    { t: 'Carro para entregas', caixa: 0, porque: 'está dentro da atividade.' },
    { t: 'Joia para o gerente promovido', caixa: 1, porque: 'presente pessoal, mesmo comprado no CNPJ.' },
    { t: 'Máquina da fábrica', caixa: 0, porque: 'bem de capital, crédito imediato.' },
    { t: 'Obra de arte na sala do diretor', caixa: 1, porque: 'uso exclusivamente pessoal.' },
    { t: 'Material de limpeza da loja', caixa: 0, porque: 'uso e consumo da empresa também dá crédito.' },
    { t: 'Carro de passeio do diretor', caixa: 1, porque: 'confusão entre empresa e pessoa.' },
  ];
}

/* ---------- cadeia de créditos ---------- */
@Component({
  selector: 'lab-cadeia',
  template: `
    <div class="controles">
      <button [attr.aria-pressed]="calote()" (click)="calote.set(!calote())">💸 A indústria não recolhe</button>
      @if (calote()) { <button [attr.aria-pressed]="rad()" (click)="rad.set(!rad())">🧾 O atacado recolhe no lugar (RAD)</button> }
    </div>
    <label class="faixa">Preço final ao consumidor (sem imposto) <output>R$ {{ final() }}</output>
      <input type="range" min="100" max="300" step="20" [value]="final()" (input)="final.set(+$any($event.target).value)" /></label>
    <div class="rola">
      <table>
        <tr><th>Elo</th><th>Vende por</th><th>Débito</th><th>Crédito</th><th>Paga</th></tr>
        @for (e of elos(); track e.nome) {
          <tr [class.sel]="e.alerta"><td>{{ e.nome }}</td><td>{{ n(e.preco) }}</td><td>{{ n(e.debito) }}</td><td>{{ n(e.credito) }}</td><td><b>{{ n(e.paga) }}</b></td></tr>
        }
        <tr><th colspan="4">Total recolhido (alíquota de 25%)</th><th>{{ n(total()) }}</th></tr>
      </table>
    </div>
    <div class="msg" [class.aviso]="calote()" role="status"><p>{{ fala() }}</p></div>
    <p class="mini suave">Alíquota inventada de 25%. Supõe que a lei condiciona o crédito à extinção do débito.</p>
  `,
})
export class LabCadeia {
  readonly calote = signal(false);
  readonly rad = signal(false);
  readonly final = signal(200);
  readonly n = (v: number) => num(v, 2);
  readonly elos = computed(() => {
    const f = this.final();
    const p1 = f * 0.4;
    const p2 = f * 0.7;
    const calote = this.calote();
    const rad = calote && this.rad();
    const d1 = p1 * 0.25;
    const d2 = p2 * 0.25;
    const d3 = f * 0.25;
    const c2 = calote && !rad ? 0 : d1;
    return [
      { nome: 'Indústria', preco: p1, debito: d1, credito: 0, paga: calote ? 0 : d1, alerta: calote },
      { nome: rad ? 'Atacado (+ RAD)' : 'Atacado', preco: p2, debito: d2, credito: c2, paga: d2 - c2 + (rad ? d1 : 0), alerta: calote },
      { nome: 'Varejo', preco: f, debito: d3, credito: d2, paga: d3 - d2, alerta: false },
    ];
  });
  readonly total = computed(() => this.elos().reduce((s, e) => s + e.paga, 0));
  readonly fala = computed(() => {
    if (!this.calote()) return 'Cada elo paga só sobre o que acrescentou. A soma dá exatamente 25% do preço final.';
    if (!this.rad()) return 'Sem pagamento da indústria, o atacado fica sem o crédito. Por isso a Constituição exige uma saída: split payment ou RAD.';
    return 'O atacado recolhe a parte da indústria e garante o próprio crédito. O total volta a fechar.';
  });
}
