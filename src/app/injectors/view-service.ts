import { InjectionToken } from "@angular/core";
import { IBaseViewService } from "../interfaces/base-view-service";

export const VIEW_SERVICE = new InjectionToken<IBaseViewService>('ViewService');
