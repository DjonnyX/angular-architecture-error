import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewComponent } from './view-component';
import { BaseComponentModule } from '../base-component/base-component.module';

@NgModule({
  declarations: [ViewComponent],
  exports: [ViewComponent],
  imports: [
    CommonModule, BaseComponentModule,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ViewComponentModule { }
