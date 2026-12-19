import { Component, input, TemplateRef } from '@angular/core';
import { VIEW_SERVICE } from '../../injectors';
import { Component3Service } from './component3.service';
import { BaseComponent } from '../base-component';

/**
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 */
@Component({
  selector: 'component3',
  templateUrl: './component3.html',
  styleUrl: './component3.scss',
  providers: [
    { provide: VIEW_SERVICE, useClass: Component3Service },
  ],
  standalone: false,
})
export class Component3 extends BaseComponent {
  renderer = input.required<TemplateRef<any>>();
}
