// Zadex helm layer for navigation. Tabs behaviour: @spartan-ng/brain.
import { Component, Directive, input, model } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorCaretLeft, phosphorCaretRight } from '@ng-icons/phosphor-icons/regular';
import { BrnTabs, BrnTabsContent, BrnTabsList, BrnTabsTrigger } from '@spartan-ng/brain/tabs';

@Directive({ selector: '[hlmTabs]', hostDirectives: [{ directive: BrnTabs, inputs: ['brnTabs: hlmTabs', 'activationMode', 'orientation'], outputs: ['tabActivated'] }], host: { class: 'zdx-tabs' } })
export class HlmTabs {}
@Directive({ selector: '[hlmTabsList]', hostDirectives: [BrnTabsList], host: { class: 'zdx-tabs-list', '[attr.data-variant]': 'variant()' } })
export class HlmTabsList { readonly variant = input<'default' | 'line'>('default'); }
@Directive({ selector: 'button[hlmTabsTrigger]', hostDirectives: [{ directive: BrnTabsTrigger, inputs: ['brnTabsTrigger: hlmTabsTrigger', 'disabled'] }], host: { class: 'zdx-tab' } })
export class HlmTabsTrigger {}
@Directive({ selector: '[hlmTabsContent]', hostDirectives: [{ directive: BrnTabsContent, inputs: ['brnTabsContent: hlmTabsContent'] }], host: { class: 'zdx-tab-panel' } })
export class HlmTabsContent {}

@Directive({ selector: 'ol[hlmBreadcrumbList]', host: { class: 'zdx-breadcrumb' } }) export class HlmBreadcrumbList {}
@Directive({ selector: 'li[hlmBreadcrumbItem]', host: { class: 'zdx-breadcrumb-item' } }) export class HlmBreadcrumbItem {}

@Component({
  selector: 'hlm-pagination',
  imports: [NgIcon],
  providers: [provideIcons({ phosphorCaretLeft, phosphorCaretRight })],
  template: `<nav aria-label="Pagination"><ul class="zdx-pagination">
    <li><button type="button" class="zdx-page" [disabled]="page() === 1" (click)="go(page() - 1)"><ng-icon name="phosphorCaretLeft" />Previous</button></li>
    @for (p of pages(); track $index) { <li>@if (p === 0) { <span class="zdx-page-gap">…</span> } @else {
      <button type="button" class="zdx-page" [attr.aria-current]="p === page() ? 'page' : null" [attr.aria-label]="'Page ' + p" (click)="go(p)">{{ p }}</button> }</li> }
    <li><button type="button" class="zdx-page" [disabled]="page() === total()" (click)="go(page() + 1)">Next<ng-icon name="phosphorCaretRight" /></button></li>
  </ul></nav>`,
})
export class HlmPagination {
  readonly page = model(1);
  readonly total = input(10);
  go(p: number) { this.page.set(Math.min(this.total(), Math.max(1, p))); }
  /** 0 marks a gap. */
  pages(): number[] {
    const t = this.total(), c = this.page();
    const keep = [...new Set([1, c - 1, c, c + 1, t])].filter((p) => p >= 1 && p <= t).sort((a, b) => a - b);
    return keep.flatMap((p, i) => (i && p - keep[i - 1] > 1 ? [0, p] : [p]));
  }
}

@Directive({ selector: 'nav[hlmSidebar]', host: { class: 'zdx-sidebar', '[attr.data-collapsed]': 'collapsed() || null' } })
export class HlmSidebar { readonly collapsed = input(false); }
@Directive({ selector: '[hlmSidebarGroupLabel]', host: { class: 'zdx-sidebar-label' } }) export class HlmSidebarGroupLabel {}
@Directive({ selector: 'a[hlmSidebarItem]', host: { class: 'zdx-sidebar-item', '[attr.aria-current]': 'active() ? "page" : null' } })
export class HlmSidebarItem { readonly active = input(false); }

@Directive({ selector: '[hlmAppShell]', host: { class: 'zdx-shell' } }) export class HlmAppShell {}
@Directive({ selector: 'header[hlmAppShellHeader]', host: { class: 'zdx-shell-header' } }) export class HlmAppShellHeader {}
@Directive({ selector: '[hlmAppShellBody]', host: { class: 'zdx-shell-body' } }) export class HlmAppShellBody {}
@Directive({ selector: 'main[hlmAppShellMain]', host: { class: 'zdx-shell-main' } }) export class HlmAppShellMain {}

export const HlmNavigationImports = [HlmTabs, HlmTabsList, HlmTabsTrigger, HlmTabsContent, HlmBreadcrumbList, HlmBreadcrumbItem, HlmPagination,
  HlmSidebar, HlmSidebarGroupLabel, HlmSidebarItem, HlmAppShell, HlmAppShellHeader, HlmAppShellBody, HlmAppShellMain] as const;
