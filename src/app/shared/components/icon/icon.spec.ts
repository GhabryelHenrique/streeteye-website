import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Icon } from './icon';

@Component({
  imports: [Icon],
  template: `<span style="font-size: 32px; color: rgb(245, 158, 11)"><app-icon name="bus" /></span>`,
})
class Host {}

describe('Icon', () => {
  it('renderiza o SVG do Lucide herdando cor e tamanho do contêiner', async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement.querySelector('app-icon');
    const svg = host.querySelector('svg');

    // O sanitizer do Angular remove <svg> de innerHTML; sem o bypass sobraria vazio.
    expect(svg).toBeTruthy();
    expect(svg!.getAttribute('stroke')).toBe('currentColor');
    expect(host.classList).toContain('app-icon');
    expect(host.getAttribute('aria-hidden')).toBe('true');
  });
});
