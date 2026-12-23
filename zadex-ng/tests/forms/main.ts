import { Component, createComponent } from '@angular/core';
import { createApplication } from '@angular/platform-browser';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HlmFormImports } from '@zadex/helm/forms';
import { HlmInputsImports } from '@zadex/helm/inputs';

@Component({
  selector: 'zdx-forms-test',
  imports: [ReactiveFormsModule, FormsModule, HlmFormImports, HlmInputsImports],
  template: `
<hlm-checkbox id="cb" [formControl]="cb" /><hlm-switch id="sw" [formControl]="sw" />
<hlm-slider id="sl" [formControl]="sl" /><hlm-slider id="slnull" [formControl]="slNull" />
<div style="position:relative"><hlm-input-otp [formControl]="otp" /></div><div style="position:relative"><hlm-input-otp /></div>
<div hlmRadioGroup id="rg" [formControl]="rg"><hlm-radio value="a">a</hlm-radio><hlm-radio value="b">b</hlm-radio></div>
<hlm-checkbox id="cbd" [formControl]="cbd" />
<hlm-calendar id="cal" [formControl]="cal" /><hlm-calendar id="calnm" [(ngModel)]="model" />
<hlm-date-picker id="dp" [formControl]="dp" /><hlm-date-picker id="dpd" [formControl]="dpd" />
<div hlmField id="field"><label hlmFieldLabel for="name">Name</label><input hlmInput id="name" /></div>`,
})
class FormsTest {
  cb = new FormControl(true); sw = new FormControl(true);
  sl = new FormControl<number[]>([30]); slNull = new FormControl<number[] | null>(null);
  otp = new FormControl('123'); rg = new FormControl('b');
  cbd = new FormControl({ value: false, disabled: true });
  cal = new FormControl<Date | null>(new Date(2026, 11, 10));
  model: Date | null = new Date(2026, 11, 5);
  dp = new FormControl<Date | null>(new Date(2026, 11, 10));
  dpd = new FormControl<Date | null>({ value: null, disabled: true });
}

(async () => {
  const app = await createApplication();
  const ref = createComponent(FormsTest, { environmentInjector: app.injector, hostElement: document.body.appendChild(document.createElement('div')) });
  app.attachView(ref.hostView);
  (window as any).c = ref.instance;
})();
