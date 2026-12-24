import { buildJsColorSchemeJSONGenerated } from './colorSchemeJSON.gb';
import { buildDotNetColorSchemeJSONGenerated } from './colorSchemeJSON.gb';

export function buildDotNetColorSchemeJSON(jsObject: any): any {
    return buildDotNetColorSchemeJSONGenerated(jsObject);
}

export function buildJsColorSchemeJSON(dotNetObject: any): any {
    return buildJsColorSchemeJSONGenerated(dotNetObject);
}
