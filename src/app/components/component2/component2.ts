import { Component } from '@angular/core';
import { VIEW_SERVICE } from '../../injectors';
import { Component2Service } from './component2.service';
import { BaseComponent } from '../base-component';

/**
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 */
@Component({
  selector: 'component2',
  templateUrl: './component2.html',
  styleUrl: './component2.scss',
  providers: [
    { provide: VIEW_SERVICE, useClass: Component2Service },
  ],
  standalone: false,
})
export class Component2 extends BaseComponent { }
