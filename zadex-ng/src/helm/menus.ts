// Zadex helm layer. Behaviour: @spartan-ng/brain or Angular CDK.
import { Directive } from '@angular/core';
import { CdkContextMenuTrigger, CdkMenu, CdkMenuBar, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';



@Directive({ selector: '[hlmMenubar]', hostDirectives: [{ directive: CdkMenuBar }], host: { class: 'zdx-menubar' } }) export class HlmMenubar {}
@Directive({ selector: 'button[hlmMenubarTrigger]', hostDirectives: [{ directive: CdkMenuItem }], host: { class: 'zdx-menubar-trigger' } }) export class HlmMenubarTrigger {}
@Directive({ selector: '[hlmContextArea]', host: { class: 'zdx-context-area', tabindex: '0' } }) export class HlmContextArea {}

export const HlmMenusImports = [HlmMenubar, HlmMenubarTrigger, HlmContextArea, CdkContextMenuTrigger, CdkMenuTrigger, CdkMenu] as const;
