import { buildJsLocationSchemeForPointGenerated } from './locationSchemeForPoint.gb';
import { buildDotNetLocationSchemeForPointGenerated } from './locationSchemeForPoint.gb';

export function buildDotNetLocationSchemeForPoint(jsObject: any): any {
    return buildDotNetLocationSchemeForPointGenerated(jsObject);
}

export function buildJsLocationSchemeForPoint(dotNetObject: any): any {
    return buildJsLocationSchemeForPointGenerated(dotNetObject);
}
