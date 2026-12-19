import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewComponentModule } from '../view-component/view-component.module';
import { Component4 } from './component4';
import { Component5Module } from '../component5/component5.module';
import { BaseComponentModule } from '../base-component/base-component.module';

@NgModule({
  declarations: [Component4],
  exports: [Component4],
  imports: [CommonModule, BaseComponentModule, ViewComponentModule, Component5Module],
  schemas: [NO_ERRORS_SCHEMA],
})
export class Component4Module { }
