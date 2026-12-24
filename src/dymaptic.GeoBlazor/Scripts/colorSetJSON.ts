import { buildJsColorSetJSONGenerated } from './colorSetJSON.gb';
import { buildDotNetColorSetJSONGenerated } from './colorSetJSON.gb';

export function buildDotNetColorSetJSON(jsObject: any): any {
    return buildDotNetColorSetJSONGenerated(jsObject);
}

export function buildJsColorSetJSON(dotNetObject: any): any {
    return buildJsColorSetJSONGenerated(dotNetObject);
}
