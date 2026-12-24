import { buildJsColorSchemeForPointGenerated } from './colorSchemeForPoint.gb';
import { buildDotNetColorSchemeForPointGenerated } from './colorSchemeForPoint.gb';

export function buildDotNetColorSchemeForPoint(jsObject: any): any {
    return buildDotNetColorSchemeForPointGenerated(jsObject);
}

export function buildJsColorSchemeForPoint(dotNetObject: any): any {
    return buildJsColorSchemeForPointGenerated(dotNetObject);
}
