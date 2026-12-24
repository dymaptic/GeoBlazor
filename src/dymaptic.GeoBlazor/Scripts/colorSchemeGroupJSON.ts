import { buildDotNetColorSchemeGroupJSONGenerated } from './colorSchemeGroupJSON.gb';
import { buildJsColorSchemeGroupJSONGenerated } from './colorSchemeGroupJSON.gb';

export function buildDotNetColorSchemeGroupJSON(jsObject: any): any {
    return buildDotNetColorSchemeGroupJSONGenerated(jsObject);
}

export function buildJsColorSchemeGroupJSON(dotNetObject: any): any {
    return buildJsColorSchemeGroupJSONGenerated(dotNetObject);
}
