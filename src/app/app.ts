import { Component, signal } from '@angular/core';
import { Component1Module } from './components/component1/component1.module';
import { Component2Module } from './components/component2/component2.module';
import { Component3Module } from './components/component3/component3.module';
import { VIEW_SERVICE } from './injectors';
import { RootComponentService } from './root-component.service';
import { Component4Module } from './components/component4/component4.module';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [
    Component1Module,
    Component2Module,
    Component3Module,
    Component4Module,
  ],
  providers: [
    { provide: VIEW_SERVICE, useClass: RootComponentService },
  ],
})
export class App {
  protected readonly title = signal('angular-architecture-error');
}
