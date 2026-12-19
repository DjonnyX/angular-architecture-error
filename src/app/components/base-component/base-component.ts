import { Component, inject, input, viewChild } from '@angular/core';
import { VIEW_SERVICE } from '../../injectors';
import { ViewComponent } from '../view-component/view-component';

/**
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 */
@Component({
    selector: 'base-component',
    template: '',
    standalone: false,
})
export class BaseComponent {
    protected _view = viewChild<ViewComponent>('view');

    get serviceId() {
        return this._view()?.service?.id ?? 'none';
    }

    protected _parentService = inject(VIEW_SERVICE, { skipSelf: true, optional: true });

    get parentService() { return this._parentService; }

    get parentServiceId() {
        return this._parentService?.id ?? 'none';
    }

    incorrect = input<boolean>(false);
}
