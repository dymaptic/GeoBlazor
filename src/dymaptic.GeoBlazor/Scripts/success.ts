import { buildDotNetSuccessGenerated } from './success.gb';
import { buildJsSuccessGenerated } from './success.gb';

export function buildDotNetSuccess(jsObject: any): any {
    return buildDotNetSuccessGenerated(jsObject);
}

export function buildJsSuccess(dotNetObject: any): any {
    return buildJsSuccessGenerated(dotNetObject);
}
