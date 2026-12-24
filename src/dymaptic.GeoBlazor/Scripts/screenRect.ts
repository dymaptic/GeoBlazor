import { buildDotNetScreenRectGenerated } from './screenRect.gb';
import { buildJsScreenRectGenerated } from './screenRect.gb';

export function buildDotNetScreenRect(jsObject: any): any {
    return buildDotNetScreenRectGenerated(jsObject);
}

export function buildJsScreenRect(dotNetObject: any): any {
    return buildJsScreenRectGenerated(dotNetObject);
}
