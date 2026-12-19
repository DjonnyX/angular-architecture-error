import { Injectable } from "@angular/core";
import { BaseViewService } from "../../services";
import { IBaseViewService } from "../../interfaces";

/**
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 */
@Injectable({
  providedIn: 'root'
})
export class Component2Service extends BaseViewService implements IBaseViewService { }