import { buildDotNetGPOptionsGenerated } from './gPOptions.gb';
import { buildJsGPOptionsGenerated } from './gPOptions.gb';

export function buildDotNetGPOptions(jsObject: any): any {
    return buildDotNetGPOptionsGenerated(jsObject);
}

export function buildJsGPOptions(dotNetObject: any): any {
    return buildJsGPOptionsGenerated(dotNetObject);
}
