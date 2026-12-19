import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Component2 } from './component2';
import { ViewComponentModule } from '../view-component/view-component.module';
import { BaseComponentModule } from '../base-component/base-component.module';

@NgModule({
  declarations: [Component2],
  exports: [Component2],
  imports: [CommonModule, BaseComponentModule, ViewComponentModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class Component2Module { }
