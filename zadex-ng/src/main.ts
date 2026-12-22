import { ApplicationRef, createComponent, Type } from '@angular/core';
import { createApplication } from '@angular/platform-browser';
import { ButtonDemo, DropdownDemo } from './demo';
import { moreDemos } from './all-demos';
import { extraDemos } from './extra-demos';

const demos: Record<string, Type<unknown>> = { Button: ButtonDemo, DropdownMenu: DropdownDemo, ...moreDemos, ...extraDemos };
let app: Promise<ApplicationRef> | undefined;

(window as any).Zadex = {
  async mount(el: Element, name: string, props: Record<string, unknown> = {}) {
    const ref = await (app ??= createApplication());
    const cmp = createComponent(demos[name], { environmentInjector: ref.injector, hostElement: el.appendChild(document.createElement('div')) });
    const set = (p: Record<string, unknown>) => Object.entries(p).forEach(([k, v]) => cmp.setInput(k, v));
    set(props);
    ref.attachView(cmp.hostView);
    return { set, destroy: () => { cmp.location.nativeElement.remove(); cmp.destroy(); } };
  },
};
