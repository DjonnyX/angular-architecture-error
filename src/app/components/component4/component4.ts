import { Component } from '@angular/core';
import { VIEW_SERVICE } from '../../injectors';
import { Component4Service } from './component4.service';
import { BaseComponent } from '../base-component';

/**
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 */
@Component({
  selector: 'component4',
  templateUrl: './component4.html',
  styleUrl: './component4.scss',
  providers: [
    { provide: VIEW_SERVICE, useClass: Component4Service },
  ],
  standalone: false,
})
export class Component4 extends BaseComponent { }
