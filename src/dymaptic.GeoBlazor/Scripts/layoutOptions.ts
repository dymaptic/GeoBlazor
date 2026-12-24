import { buildDotNetLayoutOptionsGenerated } from './layoutOptions.gb';
import { buildJsLayoutOptionsGenerated } from './layoutOptions.gb';

export function buildDotNetLayoutOptions(jsObject: any): any {
    return buildDotNetLayoutOptionsGenerated(jsObject);
}

export function buildJsLayoutOptions(dotNetObject: any): any {
    return buildJsLayoutOptionsGenerated(dotNetObject);
}
