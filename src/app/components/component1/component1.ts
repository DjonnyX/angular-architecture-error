import { Component } from '@angular/core';
import { VIEW_SERVICE } from '../../injectors';
import { Component1Service } from './component1.service';
import { BaseComponent } from '../base-component';

/**
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 */
@Component({
  selector: 'component1',
  templateUrl: './component1.html',
  styleUrl: './component1.scss',
  providers: [
    { provide: VIEW_SERVICE, useClass: Component1Service },
  ],
  standalone: false,
})
export class Component1 extends BaseComponent { }
