import { buildDotNetColorCodeJSONGenerated } from './colorCodeJSON.gb';
import { buildJsColorCodeJSONGenerated } from './colorCodeJSON.gb';

export function buildDotNetColorCodeJSON(jsObject: any): any {
    return buildDotNetColorCodeJSONGenerated(jsObject);
}

export function buildJsColorCodeJSON(dotNetObject: any): any {
    return buildJsColorCodeJSONGenerated(dotNetObject);
}
