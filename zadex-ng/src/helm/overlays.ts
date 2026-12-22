// Zadex helm layer. Behaviour: @spartan-ng/brain or Angular CDK.
import { Component, Directive } from '@angular/core';
import { BrnAlertDialog, BrnAlertDialogContent, BrnAlertDialogDescription, BrnAlertDialogOverlay, BrnAlertDialogTitle, BrnAlertDialogTrigger } from '@spartan-ng/brain/alert-dialog';
import { BrnSheet, BrnSheetClose, BrnSheetContent, BrnSheetDescription, BrnSheetOverlay, BrnSheetTitle, BrnSheetTrigger } from '@spartan-ng/brain/sheet';
import { BrnDrawer, BrnDrawerClose, BrnDrawerContent, BrnDrawerDescription, BrnDrawerHandle, BrnDrawerOverlay, BrnDrawerTitle, BrnDrawerTrigger } from '@spartan-ng/brain/drawer';
import { BrnDialogClose } from '@spartan-ng/brain/dialog';
import { BrnHoverCard, BrnHoverCardContent, BrnHoverCardTrigger } from '@spartan-ng/brain/hover-card';

@Directive({ selector: '[hlmSpinner]', host: { class: 'zdx-spin', role: 'status', '[attr.aria-label]': '"Loading"' } }) export class HlmSpinner {}

export const HlmOverlaysImports = [HlmSpinner, BrnAlertDialog, BrnAlertDialogContent, BrnAlertDialogDescription, BrnAlertDialogOverlay, BrnAlertDialogTitle, BrnAlertDialogTrigger, BrnDialogClose, BrnSheet, BrnSheetClose, BrnSheetContent, BrnSheetDescription, BrnSheetOverlay, BrnSheetTitle, BrnSheetTrigger, BrnDrawer, BrnDrawerClose, BrnDrawerContent, BrnDrawerDescription, BrnDrawerHandle, BrnDrawerOverlay, BrnDrawerTitle, BrnDrawerTrigger, BrnHoverCard, BrnHoverCardContent, BrnHoverCardTrigger] as const;
