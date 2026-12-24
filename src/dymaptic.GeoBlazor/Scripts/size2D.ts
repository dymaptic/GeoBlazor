import { buildDotNetSize2DGenerated } from './size2D.gb';
import { buildJsSize2DGenerated } from './size2D.gb';

export function buildDotNetSize2D(jsObject: any): any {
    return buildDotNetSize2DGenerated(jsObject);
}

export function buildJsSize2D(dotNetObject: any): any {
    return buildJsSize2DGenerated(dotNetObject);
}
