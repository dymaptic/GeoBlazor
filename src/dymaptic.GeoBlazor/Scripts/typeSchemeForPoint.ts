import { buildJsTypeSchemeForPointGenerated } from './typeSchemeForPoint.gb';
import { buildDotNetTypeSchemeForPointGenerated } from './typeSchemeForPoint.gb';

export function buildDotNetTypeSchemeForPoint(jsObject: any): any {
    return buildDotNetTypeSchemeForPointGenerated(jsObject);
}

export function buildJsTypeSchemeForPoint(dotNetObject: any): any {
    return buildJsTypeSchemeForPointGenerated(dotNetObject);
}
