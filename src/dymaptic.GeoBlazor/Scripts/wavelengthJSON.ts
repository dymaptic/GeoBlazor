import { buildDotNetWavelengthJSONGenerated } from './wavelengthJSON.gb';
import { buildJsWavelengthJSONGenerated } from './wavelengthJSON.gb';

export function buildDotNetWavelengthJSON(jsObject: any): any {
    return buildDotNetWavelengthJSONGenerated(jsObject);
}

export function buildJsWavelengthJSON(dotNetObject: any): any {
    return buildJsWavelengthJSONGenerated(dotNetObject);
}
