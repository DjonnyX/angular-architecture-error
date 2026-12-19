import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Component1 } from './component1';
import { ViewComponentModule } from '../view-component/view-component.module';
import { BaseComponentModule } from '../base-component/base-component.module';

@NgModule({
  declarations: [Component1],
  exports: [Component1],
  imports: [CommonModule, BaseComponentModule, ViewComponentModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class Component1Module { }
