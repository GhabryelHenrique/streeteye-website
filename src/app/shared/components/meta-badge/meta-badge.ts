import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Marca um número como alvo de engenharia, não como valor medido.
 *
 * O site é material de venda para prefeitura sob a Lei 14.133/2021, então a
 * diferença entre "medimos isso" e "projetamos para isso" precisa ser visível
 * na página, não só no nosso entendimento interno. Specs de hardware que ainda
 * não existe e latências nunca medidas em campo levam este selo; o que o código
 * comprova hoje (processamento na borda, ~1 KB por evento, nenhum vídeo sai do
 * dispositivo) fica sem selo nenhum.
 */
@Component({
  selector: 'app-meta-badge',
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `<span class="meta-badge" [title]="title()">meta</span>`,
  styles: `
    .meta-badge {
      display: inline-block;
      margin-left: 6px;
      padding: 1px 6px;
      border: 1px solid currentColor;
      border-radius: 999px;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.4px;
      text-transform: uppercase;
      vertical-align: middle;
      opacity: 0.65;
      cursor: help;
      white-space: nowrap;
    }
  `,
})
export class MetaBadge {
  readonly title = input(
    'Meta de projeto: valor-alvo de engenharia, a confirmar no piloto de 90 dias.',
  );
}
