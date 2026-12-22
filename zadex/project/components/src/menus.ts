// Zadex helm layer. Behaviour: @spartan-ng/brain or Angular CDK.
import { Directive } from '@angular/core';
import { CdkContextMenuTrigger, CdkMenu, CdkMenuBar, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { BrnCommand, BrnCommandEmpty, BrnCommandGroup, BrnCommandInput, BrnCommandItem, BrnCommandList } from '@spartan-ng/brain/command';
import { BrnNavigationMenu, BrnNavigationMenuContent, BrnNavigationMenuItem, BrnNavigationMenuLink, BrnNavigationMenuList, BrnNavigationMenuTrigger } from '@spartan-ng/brain/navigation-menu';

@Directive({ selector: '[hlmMenubar]', hostDirectives: [{ directive: CdkMenuBar }], host: { class: 'zdx-menubar' } }) export class HlmMenubar {}
@Directive({ selector: 'button[hlmMenubarTrigger]', hostDirectives: [{ directive: CdkMenuItem }], host: { class: 'zdx-menubar-trigger' } }) export class HlmMenubarTrigger {}
@Directive({ selector: '[hlmContextArea]', host: { class: 'zdx-context-area', tabindex: '0' } }) export class HlmContextArea {}
@Directive({ selector: '[hlmCommand]', hostDirectives: [{ directive: BrnCommand }], host: { class: 'zdx-command' } }) export class HlmCommand {}
@Directive({ selector: 'button[hlmCommandItem]', hostDirectives: [{ directive: BrnCommandItem, inputs: ['value', 'disabled'], outputs: ['selected'] }], host: { class: 'zdx-option zdx-command-item', type: 'button' } }) export class HlmCommandItem {}

export const HlmMenusImports = [HlmMenubar, HlmMenubarTrigger, HlmContextArea, HlmCommand, HlmCommandItem, CdkContextMenuTrigger, CdkMenuTrigger, CdkMenu, BrnCommandEmpty, BrnCommandGroup, BrnCommandInput, BrnCommandList, BrnNavigationMenu, BrnNavigationMenuContent, BrnNavigationMenuItem, BrnNavigationMenuLink, BrnNavigationMenuList, BrnNavigationMenuTrigger] as const;
