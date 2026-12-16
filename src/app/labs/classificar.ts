import { Component, computed, input, signal } from '@angular/core';

export interface Peca {
  t: string;
  caixa: number;
  porque: string;
}

/** arraste a ficha até a caixa (ou toque na ficha e depois na caixa) */
@Component({
  selector: 'app-classificar',
  template: `
    <div class="monte">
      @for (p of soltas().slice(0, 3); track p.t) {
        <button class="ficha" [class.sel]="sel() === p.t" [class.voando]="arrasto()?.t === p.t"
          [style.transform]="arrasto()?.t === p.t ? 'translate(' + arrasto()!.dx + 'px,' + arrasto()!.dy + 'px)' : null"
          (pointerdown)="pegar($event, p.t)" (pointermove)="mover($event)" (pointerup)="soltar($event)" (pointercancel)="arrasto.set(null)"
          (keydown.enter)="alternar(p.t)">{{ p.t }}</button>
      } @empty {
        <span class="suave mini">Todas classificadas.</span>
      }
      @if (soltas().length > 3) { <span class="suave mini">+ {{ soltas().length - 3 }} na fila</span> }
    </div>
    <div class="caixas" [style.--n]="caixas().length">
      @for (c of caixas(); track c; let i = $index) {
        <div class="alvo" [attr.data-caixa]="i" [class.pronta]="sel()" (click)="por(i)" (keydown.enter)="por(i)" tabindex="0" role="button" [attr.aria-label]="'Colocar em ' + c">
          <b>{{ c }}</b>
          @for (p of dentro(i); track p.t) { <span class="posta">✓ {{ p.t }}</span> }
        </div>
      }
    </div>
    @if (aviso(); as a) {
      <div class="msg entra" [class.ok]="a.ok" [class.ruim]="!a.ok" role="status"><p><strong>{{ a.ok ? 'Isso!' : 'Aí não.' }}</strong> {{ a.texto }}</p></div>
    }
    <div class="linha fim"><button class="p liso" (click)="zerar()">↺ Recomeçar</button></div>
  `,
  styles: `
    :host { display: block; }
    .monte { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; min-height: 44px; margin-bottom: 10px; }
    .ficha { min-height: 40px; padding: 6px 11px; font-size: 0.9rem; touch-action: none; cursor: grab; border-width: 2px; }
    .ficha.sel { border-color: var(--acc); background: var(--prim-fraco); }
    .ficha.voando { position: relative; z-index: 50; cursor: grabbing; box-shadow: 0 8px 20px rgba(0,0,0,.25); pointer-events: auto; }
    .caixas { display: grid; gap: 8px; grid-template-columns: repeat(var(--n), 1fr); }
    .alvo { border: 2px dashed var(--linha); border-radius: 12px; padding: 9px 8px; min-height: 96px; font-size: 0.9rem; cursor: pointer; background: var(--sup2); }
    .alvo.pronta { border-color: var(--acc); }
    .alvo b { display: block; margin-bottom: 6px; line-height: 1.3; }
    .posta { display: block; background: var(--ok-bg); border-radius: 7px; padding: 3px 6px; margin-top: 4px; font-size: 0.82rem; line-height: 1.35; }
    @media (max-width: 480px) { .alvo { font-size: 0.8rem; padding: 7px 5px; } .posta { font-size: 0.74rem; padding: 2px 4px; } }
  `,
})
export class Classificar {
  readonly caixas = input.required<string[]>();
  readonly pecas = input.required<Peca[]>();
  readonly feitas = signal<Record<string, boolean>>({});
  readonly sel = signal<string | null>(null);
  readonly aviso = signal<{ ok: boolean; texto: string } | null>(null);
  readonly arrasto = signal<{ t: string; x: number; y: number; dx: number; dy: number } | null>(null);
  readonly soltas = computed(() => this.pecas().filter((p) => !this.feitas()[p.t]));

  dentro(i: number) {
    return this.pecas().filter((p) => p.caixa === i && this.feitas()[p.t]);
  }

  pegar(ev: PointerEvent, t: string) {
    (ev.currentTarget as Element).setPointerCapture(ev.pointerId);
    this.arrasto.set({ t, x: ev.clientX, y: ev.clientY, dx: 0, dy: 0 });
  }

  mover(ev: PointerEvent) {
    const a = this.arrasto();
    if (a) this.arrasto.set({ ...a, dx: ev.clientX - a.x, dy: ev.clientY - a.y });
  }

  soltar(ev: PointerEvent) {
    const a = this.arrasto();
    this.arrasto.set(null);
    if (!a) return;
    if (Math.hypot(ev.clientX - a.x, ev.clientY - a.y) < 8) {
      this.alternar(a.t);
      return;
    }
    const alvo = document.elementsFromPoint(ev.clientX, ev.clientY).find((e) => e.hasAttribute('data-caixa'));
    if (alvo) this.julgar(a.t, Number(alvo.getAttribute('data-caixa')));
  }

  alternar(t: string) {
    this.sel.set(this.sel() === t ? null : t);
  }

  por(i: number) {
    const t = this.sel();
    if (t) this.julgar(t, i);
  }

  private julgar(t: string, i: number) {
    const p = this.pecas().find((x) => x.t === t)!;
    const ok = p.caixa === i;
    if (ok) this.feitas.update((f) => ({ ...f, [t]: true }));
    this.sel.set(null);
    this.aviso.set({ ok, texto: ok ? `${p.t}: ${p.porque}` : `"${p.t}" não vai em "${this.caixas()[i]}". Tente de novo.` });
  }

  zerar() {
    this.feitas.set({});
    this.sel.set(null);
    this.aviso.set(null);
  }
}
