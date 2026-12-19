import { Component, inject } from '@angular/core';
import { VIEW_SERVICE } from '../../injectors';

/**
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 */
@Component({
  selector: 'base-view',
  template: '',
  standalone: false,
})
export class BaseView {
  protected _service = inject(VIEW_SERVICE);

  get service() { return this._service; }
}
