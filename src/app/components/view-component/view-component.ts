import { Component, inject, input } from '@angular/core';
import { VIEW_SERVICE } from '../../injectors';

/**
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 */
@Component({
  selector: 'view-component',
  templateUrl: './view-component.html',
  styleUrl: './view-component.scss',
  standalone: false,
})
export class ViewComponent {
  protected _service = inject(VIEW_SERVICE);

  get service() { return this._service; }

  format = input<number>(1);
}
