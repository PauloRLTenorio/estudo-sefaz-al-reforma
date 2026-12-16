import { Component, computed, signal } from '@angular/core';
import { Passos } from '../shared/passos';

interface Cena {
  titulo: string;
  fala: string;
  /** trecho do quadro: x, y, largura, altura (na imagem de 1062 x 650) */
  foco: [number, number, number, number];
}

/** na mesma ordem em que o quadro foi rabiscado */
const CENAS: Cena[] = [
  { titulo: 'O mapa inteiro', foco: [0, 0, 1062, 650], fala: 'Cada linha é um tributo; cada coluna, um ano. É a transição dos tributos, que está no ADCT.' },
  { titulo: '2026: teste de 1%', foco: [90, 95, 300, 180], fala: 'CBS 0,9% + IBS 0,1%. Em 2026 o IBS é só estadual, sem parcela de município.' },
  { titulo: '2026: o resto não muda', foco: [0, 290, 430, 260], fala: 'Os três traços que param em 2026: PIS/Cofins, IPI e ICMS/ISS seguem inalterados.' },
  { titulo: '2027: PIS, Cofins e IOF-Seguros saem', foco: [0, 280, 480, 115], fala: 'Extintos em 2027. O IOF sobre seguros não vem impresso no quadro: foi escrito à mão.' },
  { titulo: 'IPI: zerado, não extinto', foco: [0, 380, 860, 85], fala: 'A partir de 2027 a alíquota vai a zero. Ele é mantido só para preservar o diferencial competitivo da Zona Franca de Manaus (ZFM), em algumas situações.' },
  { titulo: 'CBS plena, menos 0,1', foco: [260, 55, 330, 145], fala: 'Em 2027 a CBS passa a valer com alíquota plena. Em 2027 e 2028 ela é reduzida em 0,1 ponto.' },
  { titulo: 'Imposto Seletivo começa', foco: [0, 0, 560, 90], fala: 'A partir de 2027. É o "imposto do pecado": desestimula o que faz mal à saúde ou ao meio ambiente.' },
  { titulo: '2027 e 2028: o teste do IBS continua', foco: [290, 465, 300, 95], fala: 'Do começo de 2027 ao fim de 2028 o IBS segue em teste. O ICMS e o ISS só começam a cair em 2029.' },
  { titulo: 'O 0,1 do IBS agora é 0,05 + 0,05', foco: [240, 90, 350, 180], fala: '0,05% estadual e 0,05% municipal. A seta liga ao "-0,1" da CBS: o que entra de IBS sai da CBS, para não onerar o contribuinte.' },
  { titulo: '2029 a 2032: a transição de verdade', foco: [500, 475, 390, 175], fala: 'Caem as alíquotas e os benefícios fiscais do ICMS e do ISS; sobe a alíquota do IBS.' },
  { titulo: '90, 80, 70, 60', foco: [520, 470, 345, 90], fala: 'São as frações que sobram do ICMS e do ISS em 2029, 2030, 2031 e 2032: queda de 10 pontos por ano.' },
  { titulo: '2033: extintos', foco: [800, 465, 262, 100], fala: 'ICMS e ISS acabam de vez a partir de 2033. Em 2032 ainda são cobrados.' },
  { titulo: 'Tudo junto', foco: [0, 0, 1062, 650], fala: 'Passe os olhos de cima para baixo e tente dizer em voz alta o que cada círculo significa.' },
];

@Component({
  selector: 'lab-quadro',
  imports: [Passos],
  template: `
    <div class="moldura">
      <svg viewBox="0 0 1062 650" role="img" [attr.aria-label]="'Quadro da transição: ' + cena().titulo">
        <g [style.transform]="mover()">
          <image href="quadro-transicao.jpg" width="1062" height="650" />
        </g>
      </svg>
    </div>
    <app-passos [(i)]="i" [total]="cenas.length" [ritmo]="4500" />
    <div class="msg" role="status">
      <p><strong>{{ i() + 1 }}. {{ cena().titulo }}</strong><br />{{ cena().fala }}</p>
    </div>
    <div class="linha meio">
      <button class="p" [attr.aria-pressed]="inteiro()" (click)="inteiro.set(!inteiro())">🗺️ Ver o quadro inteiro</button>
      <a class="botao p" href="quadro-transicao.jpg" target="_blank" rel="noopener">🔍 Abrir a imagem</a>
    </div>
  `,
  styles: `
    .moldura { background: #fff; border: 1px solid var(--linha); border-radius: 12px; overflow: hidden; }
    svg { display: block; }
    g { transition: transform 0.6s ease; transform-origin: 0 0; }
  `,
})
export class LabQuadro {
  readonly cenas = CENAS;
  readonly i = signal(0);
  readonly inteiro = signal(false);
  readonly cena = computed(() => CENAS[this.i()]);
  readonly mover = computed(() => {
    if (this.inteiro()) return 'translate(0px, 0px) scale(1)';
    const [x, y, w, h] = this.cena().foco;
    const s = Math.min(1062 / w, 650 / h);
    // centraliza o trecho sem deixar sobrar fundo fora da imagem
    const tx = Math.min(0, Math.max(1062 - 1062 * s, 531 - s * (x + w / 2)));
    const ty = Math.min(0, Math.max(650 - 650 * s, 325 - s * (y + h / 2)));
    return `translate(${tx}px, ${ty}px) scale(${s})`;
  });
}
