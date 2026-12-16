import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Rodapé que explica o selo "meta". Acompanha toda página que usa MetaBadge. */
@Component({
  selector: 'app-meta-note',
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <p class="meta-note">
      <strong>Sobre os valores marcados como <span class="meta-note__tag">meta</span>:</strong>
      são alvos de projeto do dispositivo embarcado, definidos na especificação técnica e
      ainda não medidos em operação real. Os valores medidos serão publicados ao final do
      piloto de 90 dias. Números sem marcação descrevem o que a solução já faz hoje.
    </p>
  `,
  styles: `
    .meta-note {
      margin-top: 2rem;
      padding: 0.9rem 1.1rem;
      border-left: 3px solid currentColor;
      border-radius: 4px;
      background: rgba(127, 127, 127, 0.08);
      font-size: 13px;
      line-height: 1.6;
      opacity: 0.8;
    }

    .meta-note__tag {
      display: inline-block;
      padding: 1px 6px;
      border: 1px solid currentColor;
      border-radius: 999px;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.4px;
      text-transform: uppercase;
      vertical-align: middle;
    }
  `,
})
export class MetaNote {}
