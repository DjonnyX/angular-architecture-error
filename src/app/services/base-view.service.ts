import { Injectable } from '@angular/core';
import { IBaseViewService } from '../interfaces';

/**
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 */
@Injectable({
  providedIn: 'root'
})
export class BaseViewService implements IBaseViewService {
  protected static _nextComponentId: number = 0;

  protected _id: number = 0;
  get id() { return this._id; }

  constructor() {
    const id = BaseViewService._nextComponentId;
    BaseViewService._nextComponentId++;
    this._id = id;
  }
}
