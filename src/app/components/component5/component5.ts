import { Component } from '@angular/core';
import { VIEW_SERVICE } from '../../injectors';
import { Component1Service } from './component5.service';
import { BaseComponent } from '../base-component';

/**
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 */
@Component({
  selector: 'component5',
  templateUrl: './component5.html',
  styleUrl: './component5.scss',
  providers: [
    { provide: VIEW_SERVICE, useClass: Component1Service },
  ],
  standalone: false,
})
export class Component5 extends BaseComponent { }
