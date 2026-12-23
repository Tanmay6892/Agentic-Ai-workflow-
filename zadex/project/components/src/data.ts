// Zadex helm layer for data and content. Accordion and Avatar behaviour: @spartan-ng/brain.
import { Component, Directive, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorCaretDown } from '@ng-icons/phosphor-icons/regular';
import { BrnAccordion, BrnAccordionContent, BrnAccordionHeader, BrnAccordionItem, BrnAccordionTrigger } from '@spartan-ng/brain/accordion';
import { BrnAvatar, BrnAvatarFallback, BrnAvatarImage } from '@spartan-ng/brain/avatar';

@Directive({ selector: 'table[hlmTable]', host: { class: 'zdx-table' } }) export class HlmTable {}
@Directive({ selector: '[hlmTableContainer]', host: { class: 'zdx-table-container', tabindex: '0' } }) export class HlmTableContainer {}

@Directive({ selector: '[hlmCard]', host: { class: 'zdx-card', '[attr.data-size]': 'size()' } }) export class HlmCard { readonly size = input<'default' | 'sm'>('default'); }
@Directive({ selector: '[hlmCardHeader]', host: { class: 'zdx-card-header' } }) export class HlmCardHeader {}
@Directive({ selector: '[hlmCardTitle]', host: { class: 'zdx-card-title' } }) export class HlmCardTitle {}
@Directive({ selector: '[hlmCardDescription]', host: { class: 'zdx-card-description' } }) export class HlmCardDescription {}
@Directive({ selector: '[hlmCardContent]', host: { class: 'zdx-card-content' } }) export class HlmCardContent {}
@Directive({ selector: '[hlmCardFooter]', host: { class: 'zdx-card-footer' } }) export class HlmCardFooter {}

@Directive({ selector: '[hlmBadge]', host: { class: 'zdx-badge', '[attr.data-variant]': 'variant()' } })
export class HlmBadge { readonly variant = input<'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'destructive'>('default'); }

@Component({
  selector: 'hlm-avatar',
  imports: [BrnAvatar, BrnAvatarImage, BrnAvatarFallback],
  host: { class: 'zdx-avatar', '[attr.data-size]': 'size()', role: 'img', '[attr.aria-label]': 'name()' },
  template: `<brn-avatar class="zdx-avatar-inner">@if (src()) { <img brnAvatarImage [src]="src()" alt="" /> }<span brnAvatarFallback aria-hidden="true">{{ initials() }}</span></brn-avatar>`,
})
export class HlmAvatar {
  readonly name = input.required<string>();
  readonly src = input<string>();
  readonly size = input<'sm' | 'default' | 'lg'>('default');
  initials() { return this.name().split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase(); }
}

@Directive({ selector: '[hlmAccordion]', hostDirectives: [{ directive: BrnAccordion, inputs: ['type'] }], host: { class: 'zdx-accordion' } }) export class HlmAccordion {}
@Directive({ selector: '[hlmAccordionItem]', hostDirectives: [{ directive: BrnAccordionItem, inputs: ['isOpened', 'disabled'] }], host: { class: 'zdx-accordion-item' } }) export class HlmAccordionItem {}
@Component({
  selector: 'hlm-accordion-trigger',
  imports: [BrnAccordionHeader, BrnAccordionTrigger, NgIcon],
  providers: [provideIcons({ phosphorCaretDown })],
  template: `<h3 brnAccordionHeader class="zdx-accordion-header"><button brnAccordionTrigger class="zdx-accordion-trigger"><span><ng-content /></span><ng-icon name="phosphorCaretDown" /></button></h3>`,
})
export class HlmAccordionTrigger {}
@Component({
  selector: 'hlm-accordion-content',
  imports: [BrnAccordionContent],
  host: { class: 'zdx-contents' },
  template: `<brn-accordion-content><div class="zdx-accordion-body"><ng-content /></div></brn-accordion-content>`,
})
export class HlmAccordionContent {}

@Directive({ selector: 'dl[hlmDescriptionList]', host: { class: 'zdx-dl', '[attr.data-layout]': 'layout()' } }) export class HlmDescriptionList { readonly layout = input<'horizontal' | 'stacked'>('horizontal'); }
@Directive({ selector: '[hlmDescriptionItem]', host: { class: 'zdx-dl-item' } }) export class HlmDescriptionItem {}

@Directive({ selector: 'ol[hlmTimeline]', host: { class: 'zdx-timeline' } }) export class HlmTimeline {}
@Directive({ selector: 'li[hlmTimelineItem]', host: { class: 'zdx-timeline-item', '[attr.data-status]': 'status()' } }) export class HlmTimelineItem { readonly status = input<'default' | 'current' | 'success' | 'danger'>('default'); }

@Directive({ selector: '[hlmEmpty]', host: { class: 'zdx-empty' } }) export class HlmEmpty {}
@Directive({ selector: '[hlmEmptyMedia]', host: { class: 'zdx-empty-media', 'aria-hidden': 'true' } }) export class HlmEmptyMedia {}
@Directive({ selector: '[hlmEmptyTitle]', host: { class: 'zdx-empty-title' } }) export class HlmEmptyTitle {}
@Directive({ selector: '[hlmEmptyDescription]', host: { class: 'zdx-empty-description' } }) export class HlmEmptyDescription {}

@Directive({ selector: '[hlmFilterBar]', host: { class: 'zdx-filter-bar', role: 'search' } }) export class HlmFilterBar {}
@Directive({ selector: 'button[hlmFilterChip]', host: { class: 'zdx-chip', type: 'button' } }) export class HlmFilterChip {}

@Directive({ selector: 'header[hlmPageHeader]', host: { class: 'zdx-page-header' } }) export class HlmPageHeader {}
@Directive({ selector: '[hlmPageTitle]', host: { class: 'zdx-page-title' } }) export class HlmPageTitle {}
@Directive({ selector: '[hlmPageDescription]', host: { class: 'zdx-page-description' } }) export class HlmPageDescription {}
@Directive({ selector: '[hlmPageActions]', host: { class: 'zdx-page-actions' } }) export class HlmPageActions {}

export const HlmDataImports = [HlmTable, HlmTableContainer, HlmCard, HlmCardHeader, HlmCardTitle, HlmCardDescription, HlmCardContent, HlmCardFooter, HlmBadge, HlmAvatar,
  HlmAccordion, HlmAccordionItem, HlmAccordionTrigger, HlmAccordionContent, HlmDescriptionList, HlmDescriptionItem, HlmTimeline, HlmTimelineItem,
  HlmEmpty, HlmEmptyMedia, HlmEmptyTitle, HlmEmptyDescription, HlmFilterBar, HlmFilterChip, HlmPageHeader, HlmPageTitle, HlmPageDescription, HlmPageActions] as const;
