import { Component, computed, signal } from '@angular/core';
import { num } from '../core/util';
import { Passos } from '../shared/passos';

/* ---------- 2026: o caminho do valor recolhido ---------- */
@Component({
  selector: 'lab-compensa',
  template: `
    <div class="controles">
      <button [attr.aria-pressed]="cumpriu()" (click)="cumpriu.set(!cumpriu())">🧾 Cumpri as obrigações acessórias</button>
    </div>
    <div class="duas">
      <label class="faixa">IBS + CBS recolhidos <output>R$ {{ pago() }}</output>
        <input type="range" min="0" max="100" step="10" [value]="pago()" (input)="pago.set(+$any($event.target).value)" [disabled]="cumpriu()" /></label>
      <label class="faixa">Débito de PIS/Cofins <output>R$ {{ pis() }}</output>
        <input type="range" min="0" max="100" step="10" [value]="pis()" (input)="pis.set(+$any($event.target).value)" [disabled]="cumpriu()" /></label>
      <label class="faixa">Outros tributos federais <output>R$ {{ outros() }}</output>
        <input type="range" min="0" max="100" step="10" [value]="outros()" (input)="outros.set(+$any($event.target).value)" [disabled]="cumpriu()" /></label>
    </div>
    @if (cumpriu()) {
      <div class="msg ok" role="status"><p><strong>Nada a recolher.</strong> A LC 214 dispensou o pagamento em 2026: basta destacar IBS e CBS na nota.</p></div>
    } @else {
      <div class="placar" role="status">
        <div><small>1º abate PIS/Cofins</small><div class="numero">R$ {{ a() }}</div></div>
        <div><small>2º outro tributo federal</small><div class="numero">R$ {{ b() }}</div></div>
        <div><small>3º pede ressarcimento</small><div class="numero">R$ {{ c() }}</div></div>
      </div>
      @if (c() > 0) { <div class="msg aviso"><p>Sobrou R$ {{ c() }}: o ressarcimento sai em até <strong>60 dias</strong>, mediante requerimento.</p></div> }
    }
  `,
})
export class LabCompensa {
  readonly cumpriu = signal(false);
  readonly pago = signal(80);
  readonly pis = signal(40);
  readonly outros = signal(20);
  readonly a = computed(() => Math.min(this.pago(), this.pis()));
  readonly b = computed(() => Math.min(this.pago() - this.a(), this.outros()));
  readonly c = computed(() => this.pago() - this.a() - this.b());
}

/* ---------- linha do tempo dos tributos ---------- */
interface Faixa {
  nome: string;
  nivel: number;
  diz: string;
  cor: string;
}

@Component({
  selector: 'lab-linha',
  imports: [Passos],
  template: `
    <label class="faixa">Ano <output>{{ ano() }}{{ ano() === 2033 ? ' em diante' : '' }}</output>
      <input type="range" min="2026" max="2033" [value]="ano()" (input)="i.set(+$any($event.target).value - 2026)" aria-label="Ano da transição" /></label>
    <app-passos [(i)]="i" [total]="8" [ritmo]="1800" />
    <div class="palco">
      @for (f of faixas(); track f.nome) {
        <div class="fx" [class.fora]="f.nivel === 0">
          <b>{{ f.nome }}</b>
          <span class="trilho"><i [style.width.%]="f.nivel" [style.background]="f.cor"></i></span>
          <span class="diz">{{ f.diz }}</span>
        </div>
      }
    </div>
    <div class="msg" role="status"><p>{{ resumo() }}</p></div>
    <p class="mini suave">As barras mostram quanto cada tributo está "ligado"; não são alíquotas reais.</p>
  `,
  styles: `
    .fx { display: grid; grid-template-columns: 92px 1fr; gap: 2px 10px; align-items: center; margin-bottom: 9px; }
    .trilho { height: 14px; background: var(--linha); border-radius: 99px; overflow: hidden; }
    .trilho i { display: block; height: 100%; border-radius: 99px; transition: width 0.45s; }
    .diz { grid-column: 2; font-size: 0.82rem; color: var(--suave); line-height: 1.3; }
    .fora b { text-decoration: line-through; color: var(--suave); }
  `,
})
export class LabLinha {
  readonly i = signal(0);
  readonly ano = computed(() => 2026 + this.i());

  readonly faixas = computed<Faixa[]>(() => {
    const a = this.ano();
    const icms = a <= 2028 ? 100 : a <= 2032 ? (2038 - a) * 10 : 0;
    const ibs = a === 2026 ? 3 : a <= 2028 ? 3 : a <= 2032 ? 100 - icms : 100;
    return [
      { nome: 'CBS', nivel: a === 2026 ? 10 : 100, cor: 'var(--g2)', diz: a === 2026 ? 'teste de 0,9%' : a <= 2028 ? 'plena, menos 0,1 ponto' : 'plena' },
      { nome: 'Seletivo', nivel: a >= 2027 ? 100 : 0, cor: 'var(--g5)', diz: a >= 2027 ? 'cobrado' : 'ainda não existe na prática' },
      { nome: 'IBS', nivel: ibs, cor: 'var(--g4)', diz: a === 2026 ? '0,1% só estadual' : a <= 2028 ? '0,05% estadual + 0,05% municipal' : a <= 2032 ? 'subindo' : 'implantado' },
      { nome: 'PIS/Cofins', nivel: a === 2026 ? 100 : 0, cor: 'var(--g3)', diz: a === 2026 ? 'sem mudança' : 'extintos em 2027' },
      { nome: 'IPI', nivel: a === 2026 ? 100 : 8, cor: 'var(--cinza)', diz: a === 2026 ? 'sem mudança' : 'alíquota zero (salvo Zona Franca)' },
      { nome: 'ICMS e ISS', nivel: icms, cor: 'var(--g1)', diz: a <= 2028 ? '100% das alíquotas' : a <= 2032 ? `${icms}% das alíquotas` : 'extintos' },
    ];
  });

  readonly resumo = computed(() => {
    const a = this.ano();
    if (a === 2026) return 'Só teste: CBS 0,9% + IBS 0,1%. Nada é extinto.';
    if (a === 2027) return 'Virada federal: saem PIS, Cofins e IOF-seguros; entram CBS plena e Imposto Seletivo; IPI zerado.';
    if (a === 2028) return 'Último ano do IBS de teste (0,05 + 0,05) com ICMS e ISS intactos.';
    if (a <= 2032) return `ICMS e ISS a ${(2038 - a) * 10}%; benefícios fiscais encolhem junto; o IBS sobe para compensar.`;
    return 'ICMS e ISS extintos. O IBS substitui os dois.';
  });
}

/* ---------- transição federativa: 100 reais de IBS ---------- */
function retido(a: number) {
  if (a <= 2032) return 80;
  if (a === 2033) return 90;
  if (a >= 2078) return 0;
  return 90 * (1 - (a - 2033) / 45);
}

@Component({
  selector: 'lab-federativa',
  template: `
    <label class="faixa">Ano <output>{{ ano() }}</output>
      <input type="range" min="2029" max="2078" [value]="ano()" (input)="ano.set(+$any($event.target).value)" aria-label="Ano da transição federativa" /></label>
    <div class="controles">
      @for (a of marcos; track a) { <button class="p" [attr.aria-pressed]="ano() === a" (click)="ano.set(a)">{{ a }}</button> }
    </div>
    <div class="palco">
      <svg viewBox="0 0 360 120" role="img" [attr.aria-label]="'Percentual retido por ano; em ' + ano() + ', ' + f(r()) + '%'">
        <path [attr.d]="area" fill="var(--prim-fraco)" stroke="var(--acc)" stroke-width="2" />
        <line [attr.x1]="x(ano())" [attr.x2]="x(ano())" y1="6" y2="100" stroke="var(--tinta)" stroke-dasharray="3 3" />
        <circle [attr.cx]="x(ano())" [attr.cy]="y(r())" r="5" fill="var(--acc)" />
        @for (a of [2029, 2040, 2050, 2060, 2070, 2078]; track a) { <text [attr.x]="x(a)" y="114" text-anchor="middle" font-size="9" fill="var(--suave)">{{ a }}</text> }
      </svg>
    </div>
    <p class="mini suave">De cada R$ 100 de IBS neste ano:</p>
    <div class="bolo" role="status">
      <i [style.width.%]="r()" style="background: var(--g3)"></i>
      <i [style.width.%]="seguro()" style="background: var(--g1)"></i>
      <i [style.width.%]="destino()" style="background: var(--g2)"></i>
    </div>
    <div class="placar">
      <div><small>🟣 Média histórica (2019-2026)</small><div class="numero">R$ {{ f(r()) }}</div></div>
      <div><small>🟠 Seguro-receita (5% do resto)</small><div class="numero">R$ {{ f(seguro()) }}</div></div>
      <div><small>🟢 Destino (onde consumiu)</small><div class="numero">R$ {{ f(destino()) }}</div></div>
    </div>
    @if (ano() >= 2078) { <div class="msg ok"><p>A partir de 2078 não há mais retenção pela média histórica: vale o destino.</p></div> }
    <p class="mini suave">A conta real usa a alíquota de referência. O seguro-receita depois de 2077 segue outra regra, não tratada aqui.</p>
  `,
  styles: `.bolo { display: flex; height: 24px; border-radius: 8px; overflow: hidden; background: var(--linha); } .bolo i { display: block; transition: width 0.25s; }`,
})
export class LabFederativa {
  readonly ano = signal(2029);
  readonly marcos = [2029, 2033, 2034, 2056, 2077, 2078];
  readonly r = computed(() => retido(this.ano()));
  readonly seguro = computed(() => (this.ano() >= 2078 ? 0 : (100 - this.r()) * 0.05));
  readonly destino = computed(() => 100 - this.r() - this.seguro());
  readonly f = (v: number) => num(v, 1);
  x(a: number) {
    return 12 + ((a - 2029) / 49) * 336;
  }
  y(v: number) {
    return 100 - v;
  }
  readonly area =
    `M${this.x(2029)} 100 ` +
    Array.from({ length: 50 }, (_, k) => `L${this.x(2029 + k).toFixed(1)} ${this.y(retido(2029 + k)).toFixed(1)}`).join(' ') +
    ` L${this.x(2078)} 100 Z`;
}

/* ---------- cota municipal de 25% ---------- */
@Component({
  selector: 'lab-cota',
  template: `
    <p class="mini">De R$ 100 milhões de IBS do Estado, <b>R$ 25 milhões</b> são dos Municípios. Monte um Município:</p>
    <div class="duas">
      <label class="faixa">Parte da população do Estado <output>{{ pop() }}%</output>
        <input type="range" min="0" max="40" [value]="pop()" (input)="pop.set(+$any($event.target).value)" /></label>
      <label class="faixa">Parte no indicador de educação <output>{{ edu() }}%</output>
        <input type="range" min="0" max="40" [value]="edu()" (input)="edu.set(+$any($event.target).value)" /></label>
      <label class="faixa">Parte no indicador ambiental <output>{{ amb() }}%</output>
        <input type="range" min="0" max="40" [value]="amb()" (input)="amb.set(+$any($event.target).value)" /></label>
    </div>
    <div class="rola">
      <table>
        <tr><th>Fatia</th><th>Peso</th><th>Bolo</th><th>Este Município</th></tr>
        @for (l of linhas(); track l.nome) {
          <tr><td>{{ l.nome }}</td><td><b>{{ l.peso }}%</b></td><td>{{ f(l.bolo) }} mi</td><td>{{ f(l.seu) }} mi</td></tr>
        }
        <tr><th colspan="3">Total</th><th>R$ {{ f(total()) }} mi</th></tr>
      </table>
    </div>
    <p class="mini suave">Exemplo com números inventados. A parte igual considera os 102 municípios de Alagoas.</p>
  `,
})
export class LabCota {
  readonly pop = signal(10);
  readonly edu = signal(5);
  readonly amb = signal(5);
  readonly f = (v: number) => num(v, 2);
  readonly linhas = computed(() => [
    { nome: 'População', peso: 80, bolo: 20, seu: (20 * this.pop()) / 100 },
    { nome: 'Educação', peso: 10, bolo: 2.5, seu: (2.5 * this.edu()) / 100 },
    { nome: 'Ambiente', peso: 5, bolo: 1.25, seu: (1.25 * this.amb()) / 100 },
    { nome: 'Igual para todos', peso: 5, bolo: 1.25, seu: 1.25 / 102 },
  ]);
  readonly total = computed(() => this.linhas().reduce((s, l) => s + l.seu, 0));
}
