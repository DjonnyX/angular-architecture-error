import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Component5 } from './component5';
import { ViewComponentModule } from '../view-component/view-component.module';

@NgModule({
  declarations: [Component5],
  exports: [Component5],
  imports: [CommonModule, ViewComponentModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class Component5Module { }
