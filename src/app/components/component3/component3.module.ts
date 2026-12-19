import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Component3 } from './component3';
import { ViewComponentModule } from '../view-component/view-component.module';
import { BaseComponentModule } from '../base-component/base-component.module';

@NgModule({
  declarations: [Component3],
  exports: [Component3],
  imports: [CommonModule, BaseComponentModule, ViewComponentModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class Component3Module { }
