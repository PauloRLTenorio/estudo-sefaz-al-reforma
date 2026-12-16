import { Component, computed, signal } from '@angular/core';
import { num } from '../core/util';
import { Classificar, Peca } from './classificar';

@Component({
  selector: 'lab-tarefas',
  imports: [Classificar],
  template: `<app-classificar [caixas]="caixas" [pecas]="pecas" />`,
})
export class LabTarefas {
  readonly caixas = ['🏢 Comitê Gestor', '🏛️ Cada ente'];
  readonly pecas: Peca[] = [
    { t: 'Editar o regulamento único', caixa: 0, porque: 'só pelo Comitê.' },
    { t: 'Fiscalizar', caixa: 1, porque: 'é do auditor do ente; o Comitê coordena.' },
    { t: 'Arrecadar', caixa: 0, porque: 'o dinheiro é centralizado.' },
    { t: 'Lançar', caixa: 1, porque: 'administração tributária do ente.' },
    { t: 'Distribuir a arrecadação', caixa: 0, porque: 'do Comitê.' },
    { t: 'Cobrar', caixa: 1, porque: 'do ente.' },
    { t: 'Decidir o contencioso', caixa: 0, porque: 'processo administrativo do IBS é no Comitê.' },
    { t: 'Representar em juízo', caixa: 1, porque: 'procuradorias dos entes.' },
    { t: 'Compensar', caixa: 0, porque: 'do Comitê.' },
    { t: 'Uniformizar a interpretação', caixa: 0, porque: 'do Comitê.' },
  ];
}

@Component({
  selector: 'lab-votacao',
  template: `
    <div class="duas">
      <label class="faixa">Representantes estaduais a favor <output>{{ est() }} de 27</output>
        <input type="range" min="0" max="27" [value]="est()" (input)="est.set(+$any($event.target).value)" /></label>
      <label class="faixa">População somada desses Estados <output>{{ pop() }}%</output>
        <input type="range" min="0" max="100" [value]="pop()" (input)="pop.set(+$any($event.target).value)" /></label>
      <label class="faixa">Representantes municipais a favor <output>{{ mun() }} de 27</output>
        <input type="range" min="0" max="27" [value]="mun()" (input)="mun.set(+$any($event.target).value)" /></label>
    </div>
    <div class="placar">
      <div [class.sim]="c1()"><small>Maioria absoluta dos Estados (14+)</small><div class="numero">{{ c1() ? '✓' : '✗' }}</div></div>
      <div [class.sim]="c2()"><small>Mais de 50% da população</small><div class="numero">{{ c2() ? '✓' : '✗' }}</div></div>
      <div [class.sim]="c3()"><small>Maioria absoluta dos Municípios (14+)</small><div class="numero">{{ c3() ? '✓' : '✗' }}</div></div>
    </div>
    <div class="msg" [class.ok]="passa()" [class.ruim]="!passa()" role="status"><p><strong>{{ passa() ? 'Aprovado.' : 'Não aprovado.' }}</strong> {{ passa() ? 'As três condições juntas.' : 'Falta pelo menos uma condição. Basta um lado falhar.' }}</p></div>
  `,
  styles: `.placar > div.sim { background: var(--ok-bg); border-color: var(--ok-linha); }`,
})
export class LabVotacao {
  readonly est = signal(14);
  readonly pop = signal(45);
  readonly mun = signal(14);
  readonly c1 = computed(() => this.est() >= 14);
  readonly c2 = computed(() => this.pop() > 50);
  readonly c3 = computed(() => this.mun() >= 14);
  readonly passa = computed(() => this.c1() && this.c2() && this.c3());
}

@Component({
  selector: 'lab-identidade',
  imports: [Classificar],
  template: `<app-classificar [caixas]="caixas" [pecas]="pecas" />`,
})
export class LabIdentidade {
  readonly caixas = ['👯 Igual no IBS e na CBS', '🔀 Pode ser diferente'];
  readonly pecas: Peca[] = [
    { t: 'Fato gerador', caixa: 0, porque: 'identidade obrigatória.' },
    { t: 'Alíquota', caixa: 1, porque: 'cada ente fixa a sua.' },
    { t: 'Imunidades', caixa: 0, porque: 'identidade obrigatória.' },
    { t: 'Penalidades', caixa: 1, porque: 'fora do art. 149-B.' },
    { t: 'Base de cálculo', caixa: 0, porque: 'identidade obrigatória.' },
    { t: 'Lançamento', caixa: 1, porque: 'fora do art. 149-B.' },
    { t: 'Regras de crédito', caixa: 0, porque: 'não cumulatividade é a mesma.' },
    { t: 'Parcelamento', caixa: 1, porque: 'cobrança administrativa fica de fora.' },
    { t: 'Sujeito passivo', caixa: 0, porque: 'identidade obrigatória.' },
    { t: 'Dívida ativa', caixa: 1, porque: 'fora do art. 149-B.' },
  ];
}

@Component({
  selector: 'lab-fndr',
  template: `
    <div class="duas">
      <label class="faixa">Parte do Estado na população <output>{{ pop() }}%</output>
        <input type="range" min="0" max="20" step="0.5" [value]="pop()" (input)="pop.set(+$any($event.target).value)" /></label>
      <label class="faixa">Coeficiente do Estado no FPE <output>{{ n(fpe()) }}%</output>
        <input type="range" min="0" max="20" step="0.5" [value]="fpe()" (input)="fpe.set(+$any($event.target).value)" /></label>
    </div>
    <div class="placar" role="status">
      <div><small>População × 30%</small><div class="numero">{{ n(a()) }}</div></div>
      <div><small>FPE × 70%</small><div class="numero">{{ n(b()) }}</div></div>
      <div><small>Coeficiente no FNDR</small><div class="numero">{{ n(a() + b()) }}%</div></div>
    </div>
    <div class="msg"><p>Mexa 5 pontos em cada controle: o <b>FPE pesa mais que o dobro</b> da população.</p></div>
    <p class="mini suave">Números inventados; não são os dados reais de nenhum Estado.</p>
  `,
})
export class LabFndr {
  readonly pop = signal(1.5);
  readonly fpe = signal(4);
  readonly n = (v: number) => num(v, 2);
  readonly a = computed(() => this.pop() * 0.3);
  readonly b = computed(() => this.fpe() * 0.7);
}

@Component({
  selector: 'lab-direito',
  template: `
    <p class="mini">Uma empresa tem um benefício de ICMS. Ligue o que é verdade:</p>
    <div class="controles">
      @for (c of condicoes; track $index) {
        <button class="p" [attr.aria-pressed]="liga()[$index]" (click)="virar($index)">{{ liga()[$index] ? '☑' : '☐' }} {{ c.nome }}</button>
      }
    </div>
    <div class="msg" [class.ok]="!falta()" [class.ruim]="!!falta()" role="status"><p><strong>{{ falta() ? 'Sem compensação.' : 'Tem direito à compensação (2029 a 2032).' }}</strong> {{ falta() }}</p></div>
  `,
})
export class LabDireito {
  readonly condicoes = [
    { nome: 'Tem prazo certo', falta: 'Sem prazo certo, o benefício não é oneroso.' },
    { nome: 'Exige condições (ex.: empregos)', falta: 'Sem condição, o benefício não é oneroso.' },
    { nome: 'Concedido até 31/05/2023', falta: 'Passou da data de corte.' },
    { nome: 'Continua cumprindo as condições', falta: 'Deixou de cumprir: perde o direito.' },
  ];
  readonly liga = signal([true, true, false, true]);
  readonly falta = computed(() => this.condicoes.find((_, i) => !this.liga()[i])?.falta ?? '');
  virar(i: number) {
    this.liga.update((l) => l.map((v, k) => (k === i ? !v : v)));
  }
}
