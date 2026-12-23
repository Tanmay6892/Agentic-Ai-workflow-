// Zadex helm layer. Behaviour: @spartan-ng/brain or Angular CDK.
import { Directive, input } from '@angular/core';




@Directive({ selector: '[hlmAttachment]', host: { class: 'zdx-attachment' } }) export class HlmAttachment {}
@Directive({ selector: '[hlmAttachmentMedia]', host: { class: 'zdx-item-media' } }) export class HlmAttachmentMedia {}
@Directive({ selector: '[hlmAttachmentContent]', host: { class: 'zdx-item-content' } }) export class HlmAttachmentContent {}
@Directive({ selector: '[hlmAttachmentTitle]', host: { class: 'zdx-item-title' } }) export class HlmAttachmentTitle {}
@Directive({ selector: '[hlmAttachmentDescription]', host: { class: 'zdx-item-description' } }) export class HlmAttachmentDescription {}
@Directive({ selector: '[hlmBubbleReactions]', host: { class: 'zdx-reactions' } }) export class HlmBubbleReactions {}
@Directive({ selector: '[hlmMarker]', host: { class: 'zdx-marker' } }) export class HlmMarker {}
@Directive({ selector: '[hlmMessageContent]', host: { class: 'zdx-message-content' } }) export class HlmMessageContent {}
@Directive({ selector: '[hlmMessageHeader]', host: { class: 'zdx-message-meta' } }) export class HlmMessageHeader {}
@Directive({ selector: '[hlmMessageFooter]', host: { class: 'zdx-message-meta' } }) export class HlmMessageFooter {}
@Directive({ selector: 'ol[hlmTrace]', host: { class: 'zdx-trace' } }) export class HlmTrace {}

@Directive({ selector: '[hlmBubble]', host: { class: 'zdx-bubble', '[attr.data-variant]': 'variant()' } })
export class HlmBubble { readonly variant = input<'default' | 'muted' | 'outline' | 'destructive'>('muted'); }
@Directive({ selector: '[hlmMessage]', host: { class: 'zdx-message', '[attr.data-align]': 'align()' } })
export class HlmMessage { readonly align = input<'start' | 'end'>('start'); }
@Directive({ selector: 'li[hlmTraceStep]', host: { class: 'zdx-trace-step', '[attr.data-status]': 'status()' } })
export class HlmTraceStep { readonly status = input<'done' | 'running' | 'pending' | 'error'>('done'); }

export const HlmConversationImports = [HlmAttachment, HlmAttachmentMedia, HlmAttachmentContent, HlmAttachmentTitle, HlmAttachmentDescription, HlmBubbleReactions, HlmMarker, HlmMessageContent, HlmMessageHeader, HlmMessageFooter, HlmTrace, HlmBubble, HlmMessage, HlmTraceStep] as const;
