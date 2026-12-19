import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseComponent } from './base-component';

@NgModule({
  declarations: [BaseComponent],
  exports: [BaseComponent],
  imports: [CommonModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class BaseComponentModule { }
